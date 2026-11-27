// Native shell localization. Keep original menu items in application logic.
(() => {
  const E = require('electron');
  const dictionary = __FULL_DICTIONARY__;
  const rules = [
    [/^(\d+|No) agents? running$/, (_, n) => n === 'No' ? '没有运行中的智能体' : `${n} 个智能体运行中`],
    [/^Open Antigravity$/, '打开 Antigravity'],
    [/^Connect to WSL: (.+)$/, '连接 WSL：$1'],
    [/^Allow (.+) to use your microphone\?$/, '允许 $1 使用您的麦克风？'],
    [/^Finish this sign-in on (.+)\?$/, '要在 $1 上完成此次登录吗？'],
    [/^Sign in to your organization for (.+)\?$/, '要为 $1 登录您的组织账号吗？'],
    [/^Stop the Antigravity server on (.+)\?$/, '停止 $1 上的 Antigravity 服务器？'],
    [/^(.+) is running server (.+); this app is (.+)\. Restart the server now\?$/, '$1 正在运行服务器 $2，当前应用版本为 $3。立即重启服务器？'],
    [/^(.+) still runs Antigravity server (.+)\.$/, '$1 仍在运行 Antigravity 服务器 $2。'],
    [/^Any (agent or task|agent, task or terminal) still running on it stops\. The server starts again with this app's version\.$/, (_, what) => `其上仍在运行的${what.includes('terminal') ? '智能体、任务或终端' : '智能体或任务'}都将停止，随后服务器将以当前应用版本重新启动。`],
    [/^This window's Antigravity server runs on (.+), another machine that shares your home directory\.$/, '此窗口的 Antigravity 服务器运行在共享您主目录的另一台主机 $1 上。'],
    [/^Your Antigravity server runs on (.+), another machine that shares your home directory\.$/, '您的 Antigravity 服务器运行在共享您主目录的另一台主机 $1 上。'],
    [/^(.+), another machine that shares your home directory, started your Antigravity server\.$/, '共享您主目录的另一台主机 $1 已启动您的 Antigravity 服务器。'],
    [/^(.+) can't be the SSH config file$/, '$1 不能作为 SSH 配置文件'],
  ];
  const translate = value => {
    if (typeof value !== 'string') return value;
    const key=value.trim();
    if (dictionary[key]) return value.replace(key, () => dictionary[key]);
    for (const [pattern, replacement] of rules) {
      if (pattern.test(key)) return value.replace(key, () => key.replace(pattern, replacement));
    }
    return value;
  };
  function options(value) {
    if(!value||typeof value!=='object')return value;
    const result={...value};
    for(const key of ['title','message','detail','buttonLabel','checkboxLabel','name']) {
      if(typeof result[key]==='string')result[key]=translate(result[key]);
    }
    if(Array.isArray(result.buttons))result.buttons=result.buttons.map(translate);
    if(Array.isArray(result.filters))result.filters=result.filters.map(options);
    return result;
  }
  for(const method of ['showOpenDialog','showOpenDialogSync','showSaveDialog','showSaveDialogSync','showMessageBox','showMessageBoxSync']) {
    const original=E.dialog[method];
    if(typeof original!=='function')continue;
    E.dialog[method]=function(...args) {
      const index=args.length>1?1:0;
      args[index]=options(args[index]);
      return original.apply(this,args);
    };
  }
  const originalError=E.dialog.showErrorBox;
  E.dialog.showErrorBox=function(title,content){return originalError.call(this,translate(title),translate(content));};
  const nativeSet=E.Menu.setApplicationMenu.bind(E.Menu);
  const nativeGet=E.Menu.getApplicationMenu.bind(E.Menu);
  let originalApplicationMenu;
  function mirror(menu) {
    if(!menu)return menu;
    return E.Menu.buildFromTemplate(menu.items.map(item=>{
      const copy={};
      for(const key of ['id','type','role','sublabel','toolTip','accelerator','enabled','visible','checked','icon','registerAccelerator','acceleratorWorksWhenHidden']) {
        if(item[key]!==undefined)copy[key]=item[key];
      }
      copy.label=translate(item.label);
      if(item.submenu)copy.submenu=mirror(item.submenu);
      if(typeof item.click==='function')copy.click=(clicked,window,event)=>{
        if(item.type==='checkbox'||item.type==='radio')item.checked=clicked.checked;
        return item.click(item,window,event);
      };
      return copy;
    }));
  }
  E.Menu.setApplicationMenu=function(menu){originalApplicationMenu=menu;return nativeSet(mirror(menu));};
  E.Menu.getApplicationMenu=function(){return originalApplicationMenu===undefined?nativeGet():originalApplicationMenu;};
  const traySet=E.Tray.prototype.setContextMenu;
  E.Tray.prototype.setContextMenu=function(menu){return traySet.call(this,mirror(menu));};
})();
