# Antigravity Desktop 简体中文汉化 / Simplified Chinese Localization

[简体中文](#简体中文) | [English](#english)

---

## 简体中文

面向 **Windows 版 Google Antigravity Desktop 2.38.0** 的非官方简体中文汉化补丁。

包含 **7,632** 条翻译词条与 **171** 条动态匹配规则（涵盖时间、配额、状态、快捷键、SSH 远程提示等）。运行时完全离线工作，无需翻译 API 或额外 Python 第三方依赖。

### 支持范围

- 主界面、侧边栏、欢迎语和顶部菜单。
- 常规、应用、外观、快捷键、通知、模型、API 密钥、储备重置（Banked Resets）与浏览器设置。
- 网站访问权限（Site Access）、浏览器文件下载、Chrome Cookie 导入与实时浏览器提示。
- 电脑应用访问权限、敏感操作确认、工作区信任（受限模式）与语音听写/通话反馈。
- 个人/团队/远程智能体、项目设置、自定义扩展、插件市场及已收录的插件说明。
- 自动化页面、创建表单、输入框提示、隐私与节日装饰设置、动态状态。
- 原生弹窗、托盘菜单、加载页、IDE 安装向导与 SSH 提示。

模型及品牌名称、用户消息、模型回复正文、代码、对话链接标题和工件正文保留原文。外部网页、终端输出以及服务端未来新增内容不保证覆盖；无法匹配的文字保留原文。

### 安装

需要 Python **3.10 或更高版本**，且 Antigravity 安装在默认的当前用户目录：

```text
%LOCALAPPDATA%\Programs\antigravity\resources\app.asar
```

1. 下载或克隆本仓库。
2. 完全退出 Antigravity，包括系统托盘中的后台进程。
3. 双击 `install.cmd`，或在仓库目录运行：

```powershell
python patch.py install
```

4. 重新打开 Antigravity。

安装器会检查应用版本，备份原始程序包，并在重新打包后逐文件验证内容。补丁通过应用加载脚本实现，并非 Google 官方扩展。仓库不包含 Antigravity 程序包。

### 恢复英文

完全退出应用后，双击 `restore.cmd`，或运行：

```powershell
python patch.py restore
```

原始备份位于本机的 `backup/app.asar.original`，校验信息位于 `backup/manifest.json`。请保留此目录以便还原。

官方更新可能会覆盖汉化。安装器仅支持 **2.38.0**，恢复器也会拒绝使用旧备份覆盖已更新的应用。从旧版本升级安装时，旧版原包备份会自动归档为 `backup/app.asar.<旧版本>.original`。请勿手动将旧备份覆盖到新版本。

### 修改翻译

- `additions.tsv`：新增和修正的翻译，每行使用制表符分隔英文与中文。
- `zh-ui.js`：DOM 翻译引擎和本地覆盖词条。
- `native-ui.js`：原生菜单、托盘和对话框的显示翻译。
- `vendor/zh_cn.json`：MIT 许可的基础词典。
- `vendor/dynamic-rules.js`：经过提取和审查的纯格式化函数及动态规则。
- `build.py`：生成 `dictionary.json` 与 `zh-ui.generated.js`。
- `patch.py`：安装、版本校验、打包和恢复。

修改后完全退出应用，再运行 `python patch.py install` 即可更新。安装器会从经过校验的原始备份重新构建，不会叠加旧版补丁。运行时不会加载外部词典或执行社区安装器。

### 验证

开发验证需要 Node.js 22 或更高版本：

```powershell
python build.py
node --check zh-ui.generated.js
node test-ui.cjs
python -m py_compile patch.py build.py
```

如本机安装了受支持的 Antigravity 版本，还可以执行只检查、不修改应用的命令：

```powershell
python patch.py check
```

测试覆盖动态文案、模型名保护、输入值、代码、消息、对话标题、拆分句子、输入框提示、原生弹窗返回值和菜单动作。GitHub Actions 运行源码级检查；应用包检查需要本机安装的 Antigravity。

已在 Windows 版 Antigravity Desktop 2.38.0 上完成源码、单测及完整 ASAR 打包逐文件校验。未通过实际登录、支付或执行任务触发每一种服务端错误。

### 实现边界

界面文字通过精确匹配及锚定规则翻译；对相邻的纯文字节点组合翻译，同时保留节点以兼容界面更新。输入框仅修改提示和辅助标签，不修改用户输入的值。原生菜单使用显示副本，应用内部仍使用原始菜单对象及动作标签。

本项目修改本机应用资源，官方更新后需重新检查适配。备份、生成文件和 Python 缓存均已加入 `.gitignore`。

### 许可证与来源

采用 MIT 许可证，见 [LICENSE](LICENSE)。基础词典及部分动态规则来自 [zhonghugo/antigravity-zh](https://github.com/zhonghugo/antigravity-zh)，保留其许可证和版权声明，详见 [NOTICE.md](NOTICE.md)。

本项目与 Google 没有隶属或官方认可关系。Antigravity 及其他品牌归各自权利人所有。

---

## English

Unofficial Simplified Chinese (`zh-CN`) localization patch for **Google Antigravity Desktop 2.38.0 on Windows**.

Includes **7,632** translation entries and **171** dynamic matching rules (covering timestamps, quotas, status text, keyboard shortcuts, SSH remote prompts, etc.). Works completely offline at runtime with no translation APIs or third-party Python dependencies.

### Coverage

- Main interface, sidebar, greetings, and top menus.
- General, App, Appearance, Shortcuts, Notifications, Models, API Keys, Banked Resets, and Browser settings.
- Site Access, Browser File Downloads, Chrome cookie import, and live browser prompts.
- Computer app access permissions, sensitive action confirmation, Workspace Trust (Restricted Mode), and voice dictation / call feedback.
- Personal / Team / Remote Agents, project settings, customizations, Plugins Marketplace, and bundled plugin descriptions.
- Automations, creation forms, input placeholders, privacy & seasonal touches settings, and dynamic statuses.
- Native dialogs, tray menus, loading overlay, IDE install wizard, and SSH prompts.

Model and brand names, user messages, model responses, code blocks, conversation link titles, and artifact bodies are preserved in their original text. External web pages, terminal output, and future server-side additions are not guaranteed to be covered; unmatched text remains in English.

### Installation

Requires **Python 3.10+** and Antigravity installed in the default per-user directory:

```text
%LOCALAPPDATA%\Programs\antigravity\resources\app.asar
```

1. Download or clone this repository.
2. Fully quit Antigravity, including any background process in the system tray.
3. Double-click `install.cmd`, or run in the repository directory:

```powershell
python patch.py install
```

4. Relaunch Antigravity.

The installer verifies the app version, backs up the original archive, and verifies every packed file after repacking. This patch injects scripts into the local Electron archive and is not an official Google extension. This repository does not include Antigravity binaries or archives.

### Restore Original English

After fully quitting Antigravity, double-click `restore.cmd`, or run:

```powershell
python patch.py restore
```

The original backup is stored locally at `backup/app.asar.original` with checksums in `backup/manifest.json`. Keep this directory so you can restore cleanly.

Official updates may overwrite the localization. The installer only supports **2.38.0**, and the restorer refuses to overwrite an updated app with an older backup. When upgrading from an earlier patched version, the previous original backup is automatically archived as `backup/app.asar.<old-version>.original`. Do not manually copy an old backup over a newer release.

### Customizing Translations

- `additions.tsv`: Added and refined translations (`English<TAB>Chinese` per line).
- `zh-ui.js`: DOM translation engine and local overrides.
- `native-ui.js`: Display translations for native Electron menus, tray, and dialogs.
- `vendor/zh_cn.json`: MIT-licensed base dictionary.
- `vendor/dynamic-rules.js`: Audited pure formatting functions and dynamic rules.
- `build.py`: Generates `dictionary.json` and `zh-ui.generated.js`.
- `patch.py`: Version guard, ASAR patcher, installer, and restorer.

After editing, fully quit Antigravity and run `python patch.py install` to rebuild from the verified original backup (never stacking patches). No external dictionaries or third-party installers are fetched or executed at runtime.

### Verification

Development checks require **Node.js 22+**:

```powershell
python build.py
node --check zh-ui.generated.js
node test-ui.cjs
python -m py_compile patch.py build.py
```

If a supported Antigravity version is installed locally, you can also run a read-only check without modifying the app:

```powershell
python patch.py check
```

Tests cover dynamic strings, model name protection, input values, code blocks, user messages, conversation titles, split text nodes, input placeholders, native dialog return values, and menu actions. GitHub Actions runs source-level checks; archive verification requires a local Antigravity installation.

Verified on Windows Antigravity Desktop 2.38.0 across source checks, unit tests, and full file-by-file ASAR repack verification. Not every server-side error path was triggered via live login, billing, or task execution.

### Scope & Limitations

UI text is translated via exact dictionary lookup and anchored dynamic rules; adjacent plain-text nodes are translated together while preserving DOM nodes for framework updates. Input fields only translate placeholders and accessibility labels without altering user input values. Native menus use display copies while keeping original menu objects and action handlers intact.

This project modifies local application resources and requires re-verification after official updates. Backups, generated files, and Python caches are listed in `.gitignore`.

### License & Attribution

Licensed under the MIT License — see [LICENSE](LICENSE). Base dictionary and selected dynamic rules are derived from [zhonghugo/antigravity-zh](https://github.com/zhonghugo/antigravity-zh), with original license and copyright notices preserved in [NOTICE.md](NOTICE.md).

This project is not affiliated with or endorsed by Google. Antigravity and all other trademarks belong to their respective owners.
