"""Version-guarded ASAR patcher. Uses Python standard library only."""
import argparse, hashlib, json, os, pathlib, shutil, struct
from build import generate

ROOT = pathlib.Path(__file__).resolve().parent
TARGET = pathlib.Path(os.environ['LOCALAPPDATA']) / 'Programs/antigravity/resources/app.asar'
BACKUP = ROOT / 'backup/app.asar.original'
STATE = ROOT / 'backup/manifest.json'

def sha(data): return hashlib.sha256(data).hexdigest()

def read_asar(data):
    size = struct.unpack('<4I', data[:16])
    header = json.loads(data[16:16+size[3]])
    return header, 8 + size[1]

def entry(header, name):
    for part in name.split('/'):
        header = header['files'][part]
    return header

def extract(data, header, start, name):
    meta = entry(header, name)
    offset = start + int(meta['offset'])
    return data[offset:offset+meta['size']]

SUPPORTED_VERSION = '2.35.2'

def build(data, payload, dictionary=None):
    header, start = read_asar(data)
    package = json.loads(extract(data,header,start,'package.json'))
    if package['version'] != SUPPORTED_VERSION:
        raise RuntimeError(f'Only Antigravity Desktop {SUPPORTED_VERSION} is supported (found {package["version"]}); refusing to patch.')
    files = []
    def collect(node, prefix=''):
        for name, meta in node.get('files',{}).items():
            path = prefix + name
            if 'files' in meta: collect(meta,path+'/')
            elif 'offset' in meta and not meta.get('unpacked'): files.append((path,meta))
    collect(header)
    native=(ROOT/'native-ui.js').read_text('utf-8').replace('__FULL_DICTIONARY__',json.dumps(dictionary or {},ensure_ascii=False,separators=(',',':'))).encode()
    replacements={}
    chunks=[]; offset=0
    for name,meta in sorted(files,key=lambda item:int(item[1]['offset'])):
        content=extract(data,header,start,name)
        if name in ['dist/preload.js','dist/ideInstall/wizardPreload.js','dist/remote/sshPromptPreload.js']:
            if b'// ANTIGRAVITY_LOCAL_ZH_V1' in content: raise RuntimeError('Already patched')
            content += b'\n// ANTIGRAVITY_LOCAL_ZH_V1\n' + payload
        elif name=='dist/main.js':
            anchor=b'const electron_1 = require("electron");'
            if content.count(anchor)!=1:raise RuntimeError('Native UI hook changed')
            content=content.replace(anchor,anchor+b'\n'+native)
        elif name=='dist/loadingOverlay.js':
            content=content.replace(b'Loading Antigravity','正在加载 Antigravity'.encode())
        elif name=='dist/provisionSplash.js':
            content=content.replace(b'Setting up WSL: ','正在配置 WSL：'.encode())
        if content!=extract(data,header,start,name):
            replacements[name]=content
            if 'integrity' in meta:
                blocksize=meta['integrity'].get('blockSize',4194304)
                meta['integrity']={'algorithm':'SHA256','hash':sha(content),'blockSize':blocksize,
                    'blocks':[sha(content[i:i+blocksize]) for i in range(0,len(content),blocksize)]}
        meta['offset']=str(offset); meta['size']=len(content)
        offset+=len(content); chunks.append(content)
    raw=json.dumps(header,ensure_ascii=False,separators=(',',':')).encode()
    string_record=struct.pack('<I',len(raw))+raw
    string_record+=b'\0'*((-len(string_record))%4)
    pickle=struct.pack('<I',len(string_record))+string_record
    result=struct.pack('<II',4,len(pickle))+pickle+b''.join(chunks)
    # Check every packed file after repacking.
    check,base=read_asar(result)
    for name,_ in files:
        expected=replacements.get(name,extract(data,*read_asar(data),name))
        assert extract(result,check,base,name)==expected, name
    return result, package['version']

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('action',choices=['check','install','restore'])
    args=parser.parse_args(); current=TARGET.read_bytes()
    if args.action=='restore':
        manifest=json.loads(STATE.read_text('utf-8')); original=BACKUP.read_bytes()
        if sha(original)!=manifest['original_sha256']: raise RuntimeError('Backup hash mismatch')
        if sha(current)==manifest['original_sha256']: print('Already original'); return
        if sha(current)!=manifest['patched_sha256']: raise RuntimeError('Application changed since patch; refusing to overwrite')
        temp=TARGET.with_suffix('.asar.zh-tmp'); temp.write_bytes(original); os.replace(temp,TARGET)
        print('Original application restored'); return
    if STATE.exists():
        manifest=json.loads(STATE.read_text('utf-8'))
        if sha(current)==manifest['patched_sha256']:
            current=BACKUP.read_bytes()
            if sha(current)!=manifest['original_sha256']:raise RuntimeError('Backup hash mismatch')
    payload,dictionary=generate()
    result, version=build(current,payload,dictionary)
    print(f'Version: {version}; archive verification passed; original {len(current)} bytes, patched {len(result)} bytes')
    if args.action=='check': return
    BACKUP.parent.mkdir(exist_ok=True)
    if BACKUP.exists():
        old_backup = BACKUP.read_bytes()
        if old_backup != current:
            bh, bs = read_asar(old_backup)
            old_version = json.loads(extract(old_backup, bh, bs, 'package.json')).get('version', 'unknown')
            if old_version == version:
                raise RuntimeError('Existing backup differs; refusing to overwrite')
            archived = BACKUP.parent / f'app.asar.{old_version}.original'
            if not archived.exists():
                BACKUP.replace(archived)
            else:
                BACKUP.unlink()
            shutil.copy2(TARGET, BACKUP)
    else:
        shutil.copy2(TARGET, BACKUP)
    manifest={'version':version,'original_sha256':sha(current),'patched_sha256':sha(result),'target':str(TARGET)}
    temp=TARGET.with_suffix('.asar.zh-tmp'); temp.write_bytes(result); os.replace(temp,TARGET)
    STATE.write_text(json.dumps(manifest,indent=2),'utf-8')
    print('Translation installed. Restart Antigravity to activate.')

if __name__=='__main__': main()
