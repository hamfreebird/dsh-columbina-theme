# Columbina 主题 · 安装说明

适用于 **DeepSeek Harness Desktop 0.4.0-rc.1 / Windows**（插件版本 **1.1.0**）。`package.json` 声明的兼容范围是 `engines.dsh: ^0.4.0-rc.1`；其他 DSH 版本和操作系统尚未验证。

> **版本对应关系**：DSH 0.4.0-rc.1 请使用当前 `main` 的 v1.1.0。GitHub Releases 中现有的 **v1.0.0 只适用于 DSH 0.3.0-rc.5**，DSH 0.4.0-rc.1 会拒绝安装它；反过来，DSH 0.3.0-rc.5 也请使用 v1.0.0 Release，不要安装当前 `main`。

## 包内容

**GitHub 仓库 `main` 根目录**本身就是 v1.1.0 的可安装插件包，包含 `package.json`、`client.js`、`cordis.patch.yml`、`assets/` 等文件。当前版本通过 GitHub 源码或 Git 地址安装。

现有的 v1.0.0 Release 压缩包对应 DSH 0.3.0-rc.5（内含 `columbina-skin/`、壁纸副本、安装说明与许可文件），不适用于 DSH 0.4.0-rc.1。

主题不需要 `npm install`、构建命令或联网加载外部资源；从 GitHub 下载源码或通过 Git 地址安装时需要访问 GitHub。

## 方式 A：从 GitHub 源码安装

1. 把仓库 `main` 克隆或下载到固定位置，例如：

   ```powershell
   git clone https://github.com/hamfreebird/dsh-columbina-theme.git C:\Users\<你的用户名>\Documents\dsh-columbina-theme
   ```

   也可以从 GitHub 页面选择 **Code → Download ZIP** 后解压。请确认 `package.json` 位于所选文件夹的第一层，且其中 `version` 为 `1.1.0`、`engines.dsh` 为 `^0.4.0-rc.1`。

2. 打开 DeepSeek Harness，在左侧点 **插件**。

3. 点页面右上角的 **添加插件**。

4. 在弹出的“选择添加插件方式”中选 **安装第三方插件**（支持 npm 包、Git 仓库和本地目录）。

5. 在“添加插件”对话框的 **包名或地址** 中填入仓库根目录的完整路径，例如：

   `C:\Users\<你的用户名>\Documents\dsh-columbina-theme`

6. 点 **安装**。安装完成后，回到插件列表，确认 **Columbina theme**（中文界面显示为 **哥伦比娅主题**）已经出现且开关为开启状态。

7. 如果界面没有立刻变化，按 **Ctrl+R** 重新加载页面。打开一个 **新会话**，空白首页应显示月相、`Columbina` 字标和“月光联系着你我，不论日夜”；对话进行中的“深度求索中…”前应显示鲸鱼尾动画。

> 从本地目录安装时，DSH 会直接引用该目录。**安装后不要移动或删除它**。

## 方式 B：直接用 Git 地址安装

如果 DSH 所在环境可以访问 GitHub，也可以不手动下载仓库：

1. 打开 **插件 → 添加插件 → 安装第三方插件**。

2. 在 **包名或地址** 中填入：

   `https://github.com/hamfreebird/dsh-columbina-theme.git`

   本仓库根目录就是插件包，不需要填写子目录。DSH 会把仓库下载并安装到当前 profile。

3. 点 **安装**，确认 **Columbina theme / 哥伦比娅主题** 已启用；若界面未立即更新，按 **Ctrl+R**，再新建空白会话查看首页。

> 该方式需要联网访问 GitHub 并使用 Git；本地目录方式不需要联网。

## 启用后的行为

- 在整个 DSH 窗口铺满壁纸，并给侧栏、中心区域、输入框、菜单与插件卡片应用玻璃效果。
- **只做深色**：启用期间会强制深色外观并覆盖“外观”中的字体选择；停用插件后会恢复 DSH 当前的设置。
- 首页的月相与 `Columbina` 字标只在**新建空白独立会话**时显示，已有对话页不会出现这组主视觉。
- **Windows 侧栏按钮**：展开状态下隐藏会与月牙标识重叠的“收起侧边栏”按钮；侧栏收起后保留左上角展开按钮，桌面版 `Ctrl+B` 仍可切换侧栏。
- 鲸鱼尾动画修复只用于“深度求索中…”的运行状态；文件及第三方许可见 `THIRD_PARTY_NOTICES.md`。
- 样式与插槽注册作用于当前 DSH profile 中的全部会话；改动只影响界面表现，不会修改已有会话内容。

## 关闭、卸载与迁移

- **暂时关闭**：在 **插件** 中关闭 **Columbina theme / 哥伦比娅主题**。样式、插槽和标题修改会随插件停用而移除；若界面没有立即刷新，按 **Ctrl+R**。
- **卸载**：在插件页卸载 **Columbina theme / 哥伦比娅主题**，随后可以删除本地的插件目录。
- **不要同时启用多个全窗主题**：启用本主题前，请先停用旧终端主题或其他全窗主题。
- **从旧版本迁移**：旧本地包的包名是 `@local/dsh-columbina-skin`，从 v1.0.0 Release 安装的公开旧版是 `dsh-columbina-skin` 1.0.0。如果当前 profile 已经安装任一旧版本，请先在插件页卸载旧的 Columbina 主题，再安装本仓库 `main` 的 v1.1.0，避免版本冲突或多个全窗主题同时启用。
- **使用 DSH 0.3.0-rc.5 时**：请改用 [v1.0.0 Release](https://github.com/hamfreebird/dsh-columbina-theme/releases/tag/v1.0.0)，不要安装当前 `main`。

## 故障排查

- **安装并启用后没有变化**：确认开关已开启且当前 profile 正确，然后按 **Ctrl+R**；首页主视觉只在新会话的空白页出现。
- **提示不兼容**：当前 `main`（1.1.0）只声明支持 `^0.4.0-rc.1`。DSH 0.3.0-rc.5 请使用 v1.0.0 Release；其他 DSH 版本尚未验证，需要先做兼容测试。不要为本插件授予版本豁免代替适配或使用正确版本。
- **提示已安装或冲突**：若以前装过 `@local/dsh-columbina-skin` 或 `dsh-columbina-skin` 1.0.0，请先卸载旧包，再安装 v1.1.0。
- **没有鲸鱼尾动画**：先按 **Ctrl+R**；若仍不显示，请确认 `assets/running-whale.png` 完整保留，且当前使用的是 DSH 0.4.0-rc.1。
- **更新 DSH 后样式错乱或失效**：先停用主题并向项目提交 Issue。本主题依赖 DSH 0.4.0-rc.1 的插槽与界面结构，宿主升级后可能需要适配。

## v1.1.0 升级说明

- 版本从 1.0.0 升到 **1.1.0**，`engines.dsh` 从 `^0.3.0-rc.5` 改为 `^0.4.0-rc.1`。
- DSH 0.4 在根插槽外包了一层 `display: contents` 的包装节点。v1.1.0 将依赖 `#root` 直接子级的选择器改为不依赖该层级的 `:has()` 选择器，修复了全窗透明框、侧栏毛玻璃、中心区域遮罩和 Windows 标题栏样式。
- 壁纸、鲸鱼尾 APNG、图标、配色和文案未改动；`assets/running-whale.png` 与 DSH 0.4.0-rc.1 内置文件逐字节一致。

## 已验证与未验证

- 已验证：v1.1.0 通过本地目录链接安装到隔离的 DSH 0.4.0-rc.1 / Windows Web profile，DSH 成功组合出 `columbina-skin` 行；使用无头浏览器检查了空白首页、插件管理页与主题样式，未出现页面控制台错误或警告，另以自动客户端测试验证了停用后的状态恢复。
- 已验证：本机 DSH 0.4.0-rc.1 Windows 桌面版 profile 已从旧本地包切换为 v1.1.0，并确认对话页渲染和插槽注册正常。
- 已验证：v1.0.0 的原始主题曾在 DSH 0.3.0-rc.5 的 Windows 桌面版中安装并检查。
- 未验证：其他 DSH 版本、其他操作系统；本机桌面版的空白首页与插件页未另行人工操作检查（这两个页面已在隔离 Web profile 通过浏览器自动化检查）。

## 许可与素材

- 原创代码与文档采用 **MIT**（Copyright (c) 2026 hamfreebird），见根目录 `LICENSE`。
- `assets/running-whale.png` 来自 MIT 许可的 `@deepseek-ai/dsh-client-ui-chat` 0.4.0-rc.1（Copyright (c) 2026 DeepSeek；与 0.3.0-rc.5 的对应文件逐字节一致），许可见 `THIRD_PARTY_NOTICES.md`。
- `assets/columbina-wallpaper.jpg` **不在 MIT 许可范围内**：由项目发起人提供，原作者与来源不详，版权归原作者 / 权利人所有；仅作非商业粉丝分享。如您是权利人并希望移除，请通过 GitHub Issues 联系。
- 本项目是非官方粉丝作品，与 DeepSeek、HoYoverse / miHoYo 无关联；Columbina、原神及相关名称与角色权利归各自权利人所有。完整说明见 `THIRD_PARTY_NOTICES.md`。
