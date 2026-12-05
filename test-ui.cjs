const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/zh-ui.generated.js','utf8');
const ctx={};vm.createContext(ctx);
vm.runInContext(source.replace('// TEST_EXPORT_POINT','globalThis.api={translate,visit}; return;'),ctx);
const t=ctx.api.translate;
assert.equal(t('Settings'),'设置');
assert.equal(t('  Search shortcuts  '),'  搜索快捷键  ');
assert.equal(t('Hey fall, what should we build today?'),'你好，fall，今天想做些什么？');
assert.equal(t('Welcome back, $&. Where should we pick up?'),'欢迎回来，$&。今天从哪里开始？');
assert.equal(t('5m ago'),'5 分钟前');
assert.equal(t('Resets in 2h 10m'),'2 小时 10 分钟后重置');
assert.equal(t('Step 2 of 9'),'第 2 步（共 9 步）');
assert.equal(t('Select model, current: Claude Opus 4.6 (Thinking)'),'选择模型，当前：Claude Opus 4.6 (Thinking)');
assert.equal(t('Gemini 3.8 Flash High'),'Gemini 3.8 Flash High');
assert.equal(t('https://example.com/Settings'),'https://example.com/Settings');
assert.equal(t('const result = "Settings";'),'const result = "Settings";');
assert.equal(t('这是中文'),'这是中文');
assert.equal(t('Very specific user-written sentence.'),'Very specific user-written sentence.');
function element({excluded=false,user=false,link=false,attrs={}}={}){
 return {nodeType:1,childNodes:[],getAttribute:k=>attrs[k],setAttribute:(k,v)=>attrs[k]=v,
 closest(selector){if(selector==='a[href]')return link?{getAttribute:()=>'/c/user-title'}:null;
 return selector.includes('user-message-text')?(user?this:null):(excluded?this:null);},attrs};
}
for(const opts of [{excluded:true},{user:true},{link:true}]){
 const p=element(opts),n={nodeType:3,parentElement:p,nodeValue:'Settings'};ctx.api.visit(n);assert.equal(n.nodeValue,'Settings');
}
const input=element({attrs:{placeholder:'Search shortcuts',value:'Settings'}});ctx.api.visit(input);
assert.equal(input.attrs.placeholder,'搜索快捷键');assert.equal(input.attrs.value,'Settings');
const p=element(),n={nodeType:3,parentElement:p,nodeValue:'Settings'};ctx.api.visit(n);assert.equal(n.nodeValue,'设置');
const group=element();group.childNodes=['No ','automations',' yet'].map(s=>({nodeType:3,nodeValue:s,parentElement:group}));
ctx.api.visit(group);assert.equal(group.childNodes.map(n=>n.nodeValue).join(''),'暂无自动化');
ctx.api.visit(group);assert.equal(group.childNodes.map(n=>n.nodeValue).join(''),'暂无自动化');
assert.equal(t('You have used some of your weekly limit, it will fully refresh in 6 days, 23 hours.'),'您已消耗了部分每周额度，将在 6 天 23 小时 后完全重置刷新。');
assert.equal(t('Orchestrator Settings'),'编排器设置');
assert.equal(t('Cookies by Site'),'按网站查看 Cookie');
assert.equal(t('Customize Sidebar'),'自定义侧边栏');
assert.equal(t('Keybinding Scheme'),'快捷键方案');
assert.equal(t('Swarm stalled — no agents working'),'集群已停滞 — 当前没有智能体在工作');
assert.equal(t('Restarting the Antigravity server on devbox…'),'正在重启 devbox 上的 Antigravity 服务器…');
assert.equal(t("Yes, allow downloads from example.com"),'是，允许从 example.com 下载');
assert.equal(t('Fork in New Git Worktree'),'在新的 Git Worktree 中分叉');
assert.equal(t('Add Network Secret'),'添加网络密钥');
assert.equal(t('Approve & proceed'),'批准并继续');
assert.equal(t('Show all (12)'),'显示全部 (12)');
assert.equal(t('Hide non-admin (3)'),'隐藏非管理员 (3)');
assert.equal(t('Gemini 4 Neon (High)'),'Gemini 4 Neon (High)');
assert.equal(t('Banked Resets'),'储备重置');
assert.equal(t('Gemini API Key'),'Gemini API 密钥');
assert.equal(t('Site Access'),'网站访问权限');
assert.equal(t('This project is in Restricted Mode'),'此项目处于受限模式');
assert.equal(t('Hide Seasonal Touches'),'隐藏节日装饰');
assert.equal(t('Confirm sensitive action'),'确认敏感操作');
const textarea=element({excluded:true,attrs:{placeholder:'Search shortcuts',value:'Settings'}});textarea.matches=()=>true;
ctx.api.visit(textarea);assert.equal(textarea.attrs.placeholder,'搜索快捷键');assert.equal(textarea.attrs.value,'Settings');
console.log('UI checks passed: dynamic strings, model names, code, user input, messages and conversation titles.');

const dictionary=JSON.parse(fs.readFileSync(__dirname+'/dictionary.json','utf8'));
let shown,applicationMenu;
const electron={dialog:{showMessageBox(...args){shown=args;return 7;},showOpenDialog(...args){shown=args;return 8;},showErrorBox(){}},
 Menu:{buildFromTemplate(items){return {items};},setApplicationMenu(m){applicationMenu=m;},getApplicationMenu(){return applicationMenu;}},Tray:function(){}};
electron.Tray.prototype.setContextMenu=function(m){this.menu=m;};
vm.runInNewContext(fs.readFileSync(__dirname+'/native-ui.js','utf8').replace('__FULL_DICTIONARY__',JSON.stringify(dictionary)),{require:()=>electron});
const owner={window:1};assert.equal(electron.dialog.showMessageBox(owner,{title:'Settings',buttons:['Cancel','Quit'],defaultId:1}),7);
assert.equal(shown[0],owner);assert.equal(shown[1].title,'设置');assert.equal(shown[1].buttons[0],'取消');assert.equal(shown[1].defaultId,1);
assert.equal(electron.dialog.showMessageBox(owner,{title:'Restart SSH server',message:'devbox is running server 2.32.1; this app is 2.35.2. Restart the server now?',buttons:['Restart','Later'],defaultId:1}),7);
assert.equal(shown[1].title,'重启 SSH 服务器');assert.equal(shown[1].message,'devbox 正在运行服务器 2.32.1，当前应用版本为 2.35.2。立即重启服务器？');assert.equal(shown[1].buttons[0],'重启');assert.equal(shown[1].buttons[1],'稍后');
const original={items:[{label:'View',submenu:{items:[{label:'Copy',click(item){return item.label;}}]}}]};
electron.Menu.setApplicationMenu(original);assert.equal(original.items[0].label,'View');assert.equal(applicationMenu.items[0].label,'视图');
assert.equal(applicationMenu.items[0].submenu.items[0].click({},null,null),'Copy');assert.equal(electron.Menu.getApplicationMenu(),original);
console.log('Native UI checks passed: dialog results, window ownership, button positions and original menu actions preserved.');
