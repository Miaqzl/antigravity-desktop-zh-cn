// Antigravity Desktop 2.36.0: local, offline UI translation.
// Runs only in the application preload, not guest browser preloads.
(() => {
  const dictionary = Object.assign(Object.create(null), __FULL_DICTIONARY__, {
    'New Conversation':'新建对话','Automations':'自动化','Customizations':'自定义',
    'Projects':'项目','Conversations':'对话','Settings':'设置','Workspace':'工作区',
    'View':'视图','Window':'窗口','No Project':'未选择项目','Open Project':'打开项目',
    'Add Project':'添加项目','New Project':'新建项目','Open Folder':'打开文件夹',
    'Build me a web app':'帮我构建网页应用','Add a Gemini feature to my app':'为我的应用添加 Gemini 功能',
    'Bring over my setup from other Agentic Developer Tools':'导入其他 AI 开发工具的配置',
    'Ask anything, @ to mention, / for actions':'输入问题，@ 引用，/ 查看操作',
    'General':'常规','Account':'账号','Appearance':'外观','Theme':'主题',
    'Dark':'深色','Light':'浅色','System':'跟随系统','System Default':'跟随系统',
    'Keyboard Shortcuts':'键盘快捷键','Notifications':'通知','About':'关于',
    'Models':'模型','Model':'模型','Tools':'工具','Browser':'浏览器','Terminal':'终端',
    'Editor':'编辑器','Extensions':'扩展','Plugins':'插件','Connectors':'连接器',
    'Skills':'技能','Rules':'规则','Workflows':'工作流','MCP Servers':'MCP 服务器',
    'Advanced':'高级','Help':'帮助','Documentation':'文档','Feedback':'反馈',
    'Check for Updates':'检查更新','Sign out':'退出登录','Sign Out':'退出登录',
    'Save':'保存','Cancel':'取消','Close':'关闭','Done':'完成','Apply':'应用',
    'Back':'返回','Next':'下一步','Continue':'继续','Confirm':'确认','Delete':'删除',
    'Remove':'移除','Edit':'编辑','Rename':'重命名','Search':'搜索','Search settings':'搜索设置',
    'Search settings...':'搜索设置…','Search conversations':'搜索对话',
    'New automation':'新建自动化','New Automation':'新建自动化','Create automation':'创建自动化',
    'Create Automation':'创建自动化','Name':'名称','Description':'说明','Prompt':'提示词',
    'Schedule':'计划','Enabled':'已启用','Disabled':'已禁用','Enable':'启用','Disable':'禁用',
    'Add':'添加','Create':'创建','Import':'导入','Export':'导出','Reset':'重置',
    'Default':'默认','On':'开','Off':'关','Always':'始终','Never':'从不',
    'Open in Editor':'在编辑器中打开','Open in IDE':'在 IDE 中打开',
    'Copy':'复制','Copied':'已复制','Retry':'重试','Stop':'停止','Send':'发送',
    'Attach files':'添加附件','Add files':'添加文件','Select model':'选择模型',
    'Select a model':'选择模型','Select project':'选择项目','Select a project':'选择项目',
    'New Window':'新建窗口','Quit':'退出','Reload':'重新加载','Zoom In':'放大','Zoom Out':'缩小',
    'Actual Size':'实际大小','Toggle Full Screen':'切换全屏','Minimize':'最小化',
    'Developer Tools':'开发者工具','Open Settings':'打开设置','Manage':'管理',
    'No automations yet':'暂无自动化','No projects yet':'暂无项目',
    'Personalization':'个性化','Agent':'智能体','Conversation':'对话',
    'Permissions':'权限','Security':'安全','Privacy':'隐私','Usage':'用量',
    'Preferences':'偏好设置','Updates':'更新','Language':'语言','Display':'显示',
    'Files':'文件','Changes':'更改','Review':'审查','Planning':'规划','Fast':'快速',
    'Application':'应用','Shortcuts':'快捷键','Give Feedback':'提交反馈','Not in Project':'未关联项目',
    'Configure agent execution, queued message delivery, and permissions.':'配置智能体执行、消息排队和权限。',
    'Interface Layout':'界面布局','Knowledge Work':'日常工作','Software Engineering':'软件开发',
    'Simplified interface for research, writing, and everyday tasks.':'适合研究、写作和日常任务的简洁界面。',
    'Full interface for coding, developer tools, and managing agents.':'提供编程、开发工具和智能体管理的完整界面。',
    'Global Permissions':'全局权限','Configure global allowed and denied resource permissions.':'配置全局允许和禁止访问的资源。',
    'Learn more.':'了解更多。','Learn more':'了解更多','Permission Preset':'权限预设',
    'Controls the actions the agent can take.':'控制智能体可以执行的操作。',
    'Tool Permissions':'工具权限','Modify permissions for file, terminal, and MCP tools.':'修改文件、终端和 MCP 工具的权限。',
    'Open':'打开','Network Access Rules':'网络访问规则','Configure allowed and denied URLs for reading.':'配置允许和禁止读取的网址。',
    'Execution':'执行','Queued Messages':'排队消息','Configure when follow-up messages are sent.':'配置后续消息的发送时机。',
    'Queue':'排队','Send Immediately':'立即发送','Queue until after the current turn.':'等待当前轮次结束后发送。',
    'Interrupt the agent and send immediately.':'中断智能体并立即发送。','Keyboard shortcuts':'键盘快捷键',
    'Voice mode':'语音模式','Voice':'声音','The voice used in Voice mode. Powered by Gemini Live.':'语音模式使用的声音，由 Gemini Live 提供。',
    'Not set':'未设置','Change':'更改','Microphone':'麦克风','Input device for voice mode and dictation.':'语音模式和听写使用的输入设备。',
    'System default':'跟随系统','Volume':'音量',"How loud Antigravity's voice is.":'Antigravity 的语音播放音量。','Voice volume':'语音音量',
    'Display Options':'显示选项','Create New Project':'创建新项目','Archive conversation':'归档对话',
    'Pin conversation':'置顶对话','More options':'更多选项','More actions':'更多操作',
    'Dismiss suggestion':'关闭建议','Announcements and tips':'公告与提示','Message input':'消息输入',
    'Add context':'添加上下文','Record voice memo':'录制语音备忘','Start Voice mode':'启动语音模式',
    'Toggle Sidebar':'显示或隐藏侧边栏','Go Back':'后退','Go Forward':'前进','Search Conversations':'搜索对话',
  });
  __DYNAMIC_RULES__
  dynamicRules.unshift(
    [/^Version (\d[\w.+-]*)$/,'版本 $1'],
    [/^Install (.+)$/,(_,name)=>`安装 ${name}`],
    [/^Add (.+)$/,(_,name)=>`添加 ${name}`],
    [/^See more in (.+)$/,(_,category)=>`在${translate(category)}中查看更多`],
    [/^Turn (\d+) of (\d+)$/, '第 $1 轮，共 $2 轮'],
    [/^(\d+)([smhd])$/, (_,n,u)=>n+({s:'秒',m:'分钟',h:'小时',d:'天'}[u])+'前'],
    [/^Shortcut (.+) for (.+)$/, (_,keys,action)=>`${translate(action)}的快捷键：${keys}`],
    [/^Remove shortcut (.+) for (.+)$/, (_,keys,action)=>`移除${translate(action)}的快捷键 ${keys}`],
    [/^Add shortcut for (.+)$/, (_,action)=>`为${translate(action)}添加快捷键`],
    [/^Edit shortcut for (.+)$/, (_,action)=>`编辑${translate(action)}的快捷键`],
    [/^Current (?:subscription )?plan:\s*(.+)$/i,(_,plan)=>`当前订阅套餐：${dictionary[plan]||plan}`],
    [/^This (project|workspace) is managed by the (.+) automation and can only be deleted by deleting that automation\.$/,(_,kind,name)=>`此${kind==='project'?'项目':'工作区'}由 ${name} 自动化任务管理，只能通过删除该自动化任务来删除。`],
    [/^Yes, allow downloads from (.+)$/, '是，允许从 $1 下载'],
    [/^Yes, always allow downloads from (.+)$/, '是，始终允许从 $1 下载'],
    [/^Yes, save rule for '([\s\S]+)'$/, "是，为 '$1' 保存规则"],
    [/^Yes, always allow (.+)$/, '是，始终允许 $1'],
    [/^Couldn't delete cookies for (.+)$/, '无法删除 $1 的 Cookie'],
    [/^Restarting the Antigravity server on (.+)…$/, '正在重启 $1 上的 Antigravity 服务器…'],
    [/^Reconnecting to (.+)…$/, '正在重新连接到 $1…'],
    [/^Disconnected from (.+)$/, '已断开与 $1 的连接'],
    [/^Agents keep running on (.+) unless its server stopped\.$/, '除非服务器停止，否则智能体仍会在 $1 上继续运行。'],
    [/^Agents keep running on (.+)\.$/, '智能体仍会在 $1 上继续运行。'],
    [/^Its server on (.+) stopped, and its agents with it\.$/, '$1 上的服务器已停止，其智能体也随之停止。'],
    [/^Its agents on (.+) stopped with it\.$/, '$1 上的智能体也随之停止。'],
    [/^Trust (.+)\?$/, '信任 $1？'],
    [/^Connect to (.+) anyway\?$/, '仍要连接到 $1？'],
    [/^Add (.+) to ssh-agent\?$/, '将 $1 添加到 ssh-agent？'],
    [/^Question from (.+)$/, '来自 $1 的询问'],
    [/^Verification code for (.+)$/, '$1 的验证码'],
    [/^Current password for (.+)$/, '$1 的当前密码'],
    [/^New password for (.+)$/, '$1 的新密码'],
    [/^Confirm new password for (.+)$/, '确认 $1 的新密码'],
    [/^Password for (.+)$/, '$1 的密码'],
    [/^Passphrase for (.+)$/, '$1 的密钥口令'],
    [/^PIN for (.+)$/, '$1 的 PIN 码'],
    [/^Sign in to (.+)$/, '登录到 $1'],
    [/^Setting up WSL: (.+)$/, '正在配置 WSL：$1'],
    [/^Hide non-admin \((\d+)\)$/, '隐藏非管理员 ($1)'],
    [/^Show all \((\d+)\)$/, '显示全部 ($1)'],
    [/^Reset \((\d+)\)$/, '重置 ($1)']
  );
  const lower = new Map(Object.entries(dictionary).map(([k,v])=>[k.trim().replace(/\s+/g,' ').toLowerCase(),v]));
  const savedText = new WeakMap();
  function originalText(node) {
    const saved=savedText.get(node);
    return saved && saved.output===node.nodeValue?saved.source:node.nodeValue;
  }
  function putText(node,source,output) {
    savedText.set(node,{source,output});
    if(node.nodeValue!==output)node.nodeValue=output;
  }
  const excluded = 'script,style,pre,code,textarea,[contenteditable="true"],.prose,[class*="markdown"],[data-message-id],[class*="message-content"],[data-testid="planner-response-text"],[data-testid="progress-update-response-text"],[data-testid="artifact-view"],[data-testid="thinking-collapsible"],.cursor-edit,.monaco-editor,.xterm,[data-language],[role="code"]';
  function translate(value) {
    const key = value.trim();
    if (!/[A-Za-z]/.test(key)) return value;
    if (/^(?:Gemini \d[\w. -]*(?:\([^)]*\))?|Claude (?:Opus|Sonnet|Haiku) [\w. -]*(?:\([^)]*\))?|GPT[- ][\w. -]*(?:\([^)]*\))?)$/.test(key)) return value;
    let result = dictionary[key] || lower.get(key.replace(/\s+/g,' ').toLowerCase());
    if (!result) {
      const m = /^Welcome back, (.{1,80})\. Where should we pick up\?$/.exec(key);
      if (m) result = `欢迎回来，${m[1]}。今天从哪里开始？`;
      const greeting = /^Good to see you, (.{1,80})\. What's next\?$/.exec(key);
      if (greeting) result = `很高兴见到你，${greeting[1]}。接下来做什么？`;
      const project = /^Select project, current: (.+)$/.exec(key);
      if (project) result = `选择项目，当前：${dictionary[project[1]] || project[1]}`;
      const model = /^Select model, current: (.+)$/.exec(key);
      if (model) result = `选择模型，当前：${model[1]}`;
      const hey = /^Hey (.{1,80}), what should we build today\?$/.exec(key);
      if (hey) result = `你好，${hey[1]}，今天想做些什么？`;
      for (const [pattern,replacement] of dynamicRules) {
        if (!result && pattern.test(key)) result = key.replace(pattern,replacement);
      }
      if (!result) {
        const base = key.replace(/[.…:?!]+$/,'');
        const core = dictionary[base] || lower.get(base.toLowerCase());
        if (core) result=core+({'?':'？','!':'！',':':'：','.':'。','…':'…'}[key.slice(-1)]||'');
      }
    }
    if (result && /quota|limit|refresh|reset/i.test(key)) {
      result=result.replace(/(\d+)\s+(days?|hours?|minutes?|seconds?)/gi,(_,n,u)=>n+' '+({day:'天',hour:'小时',minute:'分钟',second:'秒'}[u.toLowerCase().replace(/s$/,'')])).replace(/(天|小时|分钟|秒),\s*/g,'$1 ');
    }
    return result ? value.replace(key, () => result) : value;
  }
  function visit(root) {
    if (root.nodeType === 3) {
      if (root.parentElement && !root.parentElement.closest(excluded) && !isUserContent(root.parentElement)) {
        const source=originalText(root);
        putText(root,source,translate(source));
      }
      return;
    }
    if (root.nodeType !== 1) return;
    const skipped=root.closest(excluded);
    if(skipped && !root.matches?.('textarea,input,[contenteditable]'))return;
    for (const attr of ['placeholder','title','aria-label','data-tooltip-content']) {
      const old = root.getAttribute(attr);
      if (old) { const next = translate(old); if (next !== old) root.setAttribute(attr,next); }
    }
    if(skipped)return;
    // React often renders one sentence as several adjacent Text nodes.
    // Translate the sentence together, retaining every node for reconciliation.
    if(root.childNodes.length>1 && Array.from(root.childNodes).every(n=>n.nodeType===3) && !isUserContent(root)) {
      const nodes=Array.from(root.childNodes), originals=nodes.map(originalText);
      const source=originals.join(''), output=translate(source);
      if(source!==output) {
        nodes.forEach((node,i)=>putText(node,originals[i],i===0?output:''));
        return;
      }
    }
    for (const node of root.childNodes) visit(node);
  }
  function isUserContent(element) {
    // Conversation titles, repository names and resource names are user data.
    const link = element.closest('a[href]');
    if (link && /\/(?:c|project)\//.test(link.getAttribute('href')||'')) return true;
    return !!element.closest('[data-testid="user-message-text"],[data-testid="user-message"],[data-testid="user-message-content"]');
  }
  // TEST_EXPORT_POINT
  function start() {
    if (!document.body) return;
    document.documentElement.lang = 'zh-CN';
    visit(document.body);
    const pending = new Set(); let scheduled = false;
    const observer = new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'childList') for (const n of r.addedNodes) pending.add(n.nodeType===3?n.parentElement:n);
        else pending.add(r.type==='characterData'?r.target.parentElement:r.target);
      }
      if (scheduled) return;
      scheduled = true;
      setTimeout(() => {
        scheduled = false;
        for (const node of pending) if (node?.isConnected) visit(node);
        pending.clear();
      }, 30);
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','data-tooltip-content']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
