# Antigravity Desktop 简体中文汉化

面向 **Windows 版 Google Antigravity Desktop 2.36.0** 的非官方汉化补丁。

包含 7,358 条翻译，以及时间、配额、状态、快捷键、SSH 远程提示等动态匹配规则。运行时离线工作，不需要翻译 API 或额外 Python 依赖。

## 支持范围

- 主界面、侧边栏、欢迎语和顶部菜单。
- 常规、应用、外观、快捷键、通知、模型与浏览器设置。
- 项目设置、自定义扩展、插件市场及已收录的插件说明。
- 自动化页面、创建表单、输入框提示和动态状态。
- 原生弹窗、托盘菜单、加载页、IDE 安装向导与 SSH 提示。

模型及品牌名称、用户消息、模型回复正文、代码、对话链接标题和工件正文保留原文。外部网页、终端输出以及服务端未来新增内容不保证覆盖；无法匹配的文字保留原文。

## 安装

需要 Python **3.10 或更高版本**，且 Antigravity 安装在默认的当前用户目录：

```text
%LOCALAPPDATA%\Programs\antigravity\resources\app.asar
```

1. 下载或克隆仓库。
2. 完全退出 Antigravity，包括系统托盘中的后台进程。
3. 双击 `install.cmd`，或在仓库目录运行：

```powershell
python patch.py install
```

4. 重新打开 Antigravity。

安装器检查应用版本，备份原始程序包，并在重新打包后逐文件验证内容。补丁通过应用加载脚本实现，不是 Google 官方扩展。仓库不包含 Antigravity 程序包。

## 恢复英文

完全退出应用后，双击 `restore.cmd`，或运行：

```powershell
python patch.py restore
```

原始备份位于本机的 `backup/app.asar.original`，校验信息位于 `backup/manifest.json`。请保留这个目录，以便还原。

官方更新可能覆盖汉化。安装器仅支持 2.36.0，恢复器也会拒绝使用旧备份覆盖已经更新的应用。从旧版本升级安装时，旧版原包备份会自动归档为 `backup/app.asar.<旧版本>.original`。请勿手动把旧备份覆盖到新版本。

## 修改翻译

- `additions.tsv`：新增和修正的翻译，每行用制表符分隔英文与中文。
- `zh-ui.js`：DOM 翻译引擎和本地覆盖词条。
- `native-ui.js`：原生菜单、托盘和对话框的显示翻译。
- `vendor/zh_cn.json`：MIT 许可的基础词典。
- `vendor/dynamic-rules.js`：经过提取和审查的纯格式化函数及动态规则。
- `build.py`：生成 `dictionary.json` 与 `zh-ui.generated.js`。
- `patch.py`：安装、版本校验、打包和恢复。

修改后完全退出应用，再运行 `python patch.py install` 即可更新。安装器从经过校验的原始备份重新构建，不会叠加旧版补丁。运行时不会加载外部词典或执行社区安装器。

## 验证

开发验证需要 Node.js 22 或更高版本：

```powershell
python build.py
node --check zh-ui.generated.js
node test-ui.cjs
python -m py_compile patch.py build.py
```

如本机安装了支持的 Antigravity 版本，还可以执行只检查、不修改应用的命令：

```powershell
python patch.py check
```

测试覆盖动态文案、模型名保护、输入值、代码、消息、对话标题、拆分句子、输入框提示、原生弹窗返回值和菜单动作。GitHub Actions 运行源码级检查；应用包检查需要本机安装的 Antigravity。

已在 Windows 的 2.36.0 桌面版完成源码、单测及完整 ASAR 打包逐文件校验。未通过实际登录、支付或执行任务触发每一种服务端错误。

## 实现边界

界面文字通过精确匹配及锚定规则翻译；对相邻的纯文字节点组合翻译，同时保留节点以兼容界面更新。输入框只修改提示和辅助标签，不修改用户输入的值。原生菜单使用显示副本，应用内部仍使用原始菜单对象及动作标签。

本项目修改本机应用资源，官方更新后需重新检查适配。备份、生成文件和 Python 缓存均已加入 `.gitignore`。

## 许可证与来源

采用 MIT 许可证，见 [LICENSE](LICENSE)。基础词典及部分动态规则来自 [zhonghugo/antigravity-zh](https://github.com/zhonghugo/antigravity-zh)，保留其许可证和版权声明，详见 [NOTICE.md](NOTICE.md)。

本项目与 Google 没有隶属或官方认可关系。Antigravity 及其他品牌归各自权利人所有。
