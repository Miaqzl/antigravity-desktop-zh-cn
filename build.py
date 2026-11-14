"""Build an offline payload from reviewed data; never executes vendor code."""
import json,pathlib,re
ROOT=pathlib.Path(__file__).resolve().parent

def generate():
    dictionary=json.loads((ROOT/'vendor/zh_cn.json').read_text('utf-8'))
    dictionary={k.strip():v for k,v in dictionary.items() if k.strip() and isinstance(v,str)}
    for line in (ROOT/'additions.tsv').read_text('utf-8').splitlines():
        if '\t' in line:
            key,value=line.split('\t',1);dictionary[key]=value
    dictionary.update({
        'Hey there, what should we build today?':'你好，今天想做些什么？',
        'Welcome back. Where should we pick up?':'欢迎回来。今天从哪里开始？',
        "Good to see you. What's next?":'很高兴见到你。接下来做什么？',
        'Passkeys':'通行密钥','Connect a device':'连接设备','Open workspace':'打开工作区',
        'Select Download Folder':'选择下载文件夹','Choose an SSH config file':'选择 SSH 配置文件',
        'SSH connection failed':'SSH 连接失败','Stop SSH server':'停止 SSH 服务器',
        "Couldn't connect to the SSH host. See the app log.":'无法连接到 SSH 主机，请查看应用日志。',
        'Reconnect first, then stop its server.':'请先重新连接，再停止服务器。',
        'Choose a Passkey':'选择通行密钥','Select a passkey account to continue:':'选择通行密钥账号以继续：',
        'Connection info…':'连接信息…','Connection info':'连接信息',
        'The connection was closed before it finished.':'连接尚未完成便已关闭。',
        'RPC call failed':'RPC 调用失败',
        'Controls whether terminal commands require your approval before running.\n\nNote: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.':'控制终端命令运行前是否需要您的批准。\n\n注意：此设置的更改仅适用于之后发送给智能体的新消息。正在进行的响应将继续使用此前的设置。',
        'Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace).':'设置网址中的 workspaceUri 参数并重新加载，以切换当前工作区。请选择现有项目的文件夹，或输入自定义 URI（例如 file:///path/to/workspace）。',
    })
    (ROOT/'dictionary.json').write_text(json.dumps(dictionary,ensure_ascii=False,indent=2),encoding='utf-8')
    # Reviewed, MIT-licensed pure formatting functions and anchored rules.
    rules=(ROOT/'vendor/dynamic-rules.js').read_text('utf-8')
    template=(ROOT/'zh-ui.js').read_text('utf-8')
    payload=template.replace('__FULL_DICTIONARY__',json.dumps(dictionary,ensure_ascii=False,separators=(',',':'))).replace('__DYNAMIC_RULES__',rules)
    (ROOT/'zh-ui.generated.js').write_text(payload,encoding='utf-8')
    print(f'Built {len(dictionary)} translations and {rules.count("[/^")} dynamic rules')
    return payload.encode(),dictionary

if __name__=='__main__':generate()
