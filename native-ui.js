// Native shell localization. Keep original menu items in application logic.
(() => {
  const E = require('electron');
  const dictionary = __FULL_DICTIONARY__;
  const translate = value => {
    if (typeof value !== 'string') return value;
    const key=value.trim();
    if (dictionary[key]) return value.replace(key,dictionary[key]);
    const count=/^(\d+|No) agents? running$/.exec(key);
    if(count)return count[1]==='No'?'没有运行中的智能体':`${count[1]} 个智能体运行中`;
    if(/^Open Antigravity$/.test(key))return '打开 Antigravity';
    if(/^Connect to WSL: /.test(key))return key.replace('Connect to WSL: ','连接 WSL：');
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
