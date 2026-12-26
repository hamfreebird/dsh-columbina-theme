# Columbina 主题 · 安装说明

适用于 **DeepSeek Harness Desktop**。本主题在 **DSH 0.3.0-rc.5 / Windows 桌面版** 上制作并验证；清单声明的兼容范围是 `engines.dsh: ^0.3.0-rc.5`，其他 DSH 版本和操作系统尚未验证。

## 包内容

**GitHub 仓库根目录**本身就是可安装的插件包，包含 `package.json`、`client.js`、`cordis.patch.yml`、`assets/` 等文件。

**GitHub Release 压缩包**解压后包含：

- `columbina-skin/` — 可安装的完整主题插件目录，含 `assets/columbina-wallpaper.jpg` 和 `assets/running-whale.png`。
- `wallpaper/Columbina-wallpaper.jpg` — 独立的壁纸原图副本，方便个人查看。
- `安装说明.md` — 本说明。
- `LICENSE`、`THIRD_PARTY_NOTICES.md` — 原创代码许可证及素材权利说明。

主题不需要 `npm install`、构建命令或联网加载外部资源。

## 方式 A：从 GitHub 源码安装

1. 把仓库克隆或下载到固定位置，例如：

   ```powershell
   git clone https://github.com/hamfreebird/dsh-columbina-theme.git C:\Users\<你的用户名>\Documents\dsh-columbina-theme
   ```

   也可以从 GitHub 页面选择 **Code → Download ZIP** 后解压。请确认你选中的文件夹第一层直接含有 `package.json`、`cordis.patch.yml` 和 `client.js`。

2. 打开 DeepSeek Harness，在左侧点 **插件**。

3. 点页面右上角的 **添加插件**。

4. 在弹出的“选择添加插件方式”中选 **安装第三方插件**（支持 npm 包、Git 仓库和本地目录）。

5. 在“添加插件”对话框的 **包名或地址** 中填入仓库根目录的完整路径，例如：

   `C:\Users\<你的用户名>\Documents\dsh-columbina-theme`

6. 点 **安装**。安装完成后，回到插件列表，确认 **Columbina theme**（中文界面显示为 **哥伦比娅主题**）已经出现且开关为开启状态。

7. 如果界面没有立刻变化，按 **Ctrl+R** 重新加载页面。打开一个 **新会话**，空白首页应显示月相、`Columbina` 字标和“月光联系着你我，不论日夜”；对话进行中的“深度求索中…”前应显示鲸鱼尾动画。

> 从本地目录安装时，DSH 会直接引用该目录。**安装后不要移动或删除它**。

## 方式 B：从 Release 压缩包安装

1. 打开 [Releases](https://github.com/hamfreebird/dsh-columbina-theme/releases)，在 `v1.0.0` 中下载 zip 安装包。

2. 将压缩包解压到一个固定位置，例如：

   `C:\Users\<你的用户名>\Documents\Columbina-Theme\`

   解压后会得到 `Columbina-Theme-v1.0.0\columbina-skin` 文件夹。

3. 按“方式 A”的第 2–4 步打开 **插件 → 添加插件 → 安装第三方插件**。

4. 在 **包名或地址** 中填入 `columbina-skin` 文件夹的完整路径，例如：

   `C:\Users\<你的用户名>\Documents\Columbina-Theme\Columbina-Theme-v1.0.0\columbina-skin`

   **不要直接填 `.zip` 路径**，也不要只填 `README.md` 等单个文件。

5. 点 **安装**，确认 **Columbina theme / 哥伦比娅主题** 已启用。若界面未立即更新，按 **Ctrl+R**；新会话首页应出现主题主视觉。

## 方式 C：直接用 Git 地址安装

如果 DSH 所在环境可以访问 GitHub，也可以不手动下载仓库：

1. 打开 **插件 → 添加插件 → 安装第三方插件**。

2. 在 **包名或地址** 中填入：

   `https://github.com/hamfreebird/dsh-columbina-theme.git`

   本仓库根目录就是插件包，不需要填写子目录。DSH 会把仓库下载并安装到当前 profile。

3. 点 **安装**，确认 **Columbina theme / 哥伦比娅主题** 已启用；若界面未立即更新，按 **Ctrl+R**，再新建空白会话查看首页。

> 该方式需要联网访问 GitHub 并使用 Git；本地目录和 Release 压缩包方式不需要联网。

## 启用后的行为

- 在整个 DSH 窗口铺满壁纸，并给侧栏、中心区域、输入框、菜单与插件卡片应用玻璃效果。
- **只做深色**：启用期间会强制深色外观并覆盖“外观”中的字体选择；停用插件后会恢复 DSH 当前的设置。
- 首页的月相与 `Columbina` 字标只在**新建空白独立会话**时显示，已有对话页不会出现这组主视觉。
- 鲸鱼尾动画修复只用于“深度求索中…”的运行状态；文件及第三方许可见 `THIRD_PARTY_NOTICES.md`。
- 样式与插槽注册作用于当前 DSH profile 中的全部会话；改动只影响界面表现，不会修改已有会话内容。

## 关闭、卸载与迁移

- **暂时关闭**：在 **插件** 中关闭 **Columbina theme / 哥伦比娅主题**。样式、插槽和标题修改会随插件停用而移除；若界面没有立即刷新，按 **Ctrl+R**。
- **卸载**：在插件页卸载 **Columbina theme / 哥伦比娅主题**，随后可以删除本地的插件目录。
- **不要同时启用多个全窗主题**：启用本主题前，请先停用旧终端主题或其他全窗主题。
- **从旧的本地 Columbina 包迁移**：旧包包名是 `@local/dsh-columbina-skin`，本仓库公开的包名是 `dsh-columbina-skin`。如果同一 profile 已经安装过旧包，请先在插件页卸载旧的 Columbina theme，再用本仓库根目录或 Release 中的 `columbina-skin` 安装，避免两个同名主题同时启用。

## 故障排查

- **安装并启用后没有变化**：确认开关已开启且当前 profile 正确，然后按 **Ctrl+R**；首页主视觉只在新会话的空白页出现。
- **提示不兼容**：本主题只声明支持 `^0.3.0-rc.5`。请确认 DSH 版本；尚未验证的版本或系统需要先做兼容测试。
- **提示已安装或不兼容旧包**：若以前装过 `@local/dsh-columbina-skin`，请先卸载旧包，再安装公开包 `dsh-columbina-skin`。
- **没有鲸鱼尾动画**：先按 **Ctrl+R**；若仍不显示，请确认 `assets/running-whale.png` 完整保留。其他 DSH 版本可能已修复或改动了该资源路径，本主题的兼容范围仍以声明为准。
- **更新 DSH 后样式错乱或失效**：先停用主题并向项目提交 Issue。本主题依赖 DSH 0.3.0-rc.5 的插槽与界面结构，宿主升级后可能需要适配。

## 已验证与未验证

- 已验证：主题原版在 DSH 0.3.0-rc.5 的 Windows 桌面版中安装并启用；检查了空白首页、进行中的对话和插件管理页的显示，并测试了主题资源响应。
- 公开版变更：将包名从 `@local/dsh-columbina-skin` 改为 `dsh-columbina-skin`，补充 `engines.dsh`、许可证、第三方声明与公开文档；图片文件未改动。公开版完成了静态、清单和打包核验，并在临时隔离 profile 中验证了本地目录链接、Git 地址安装和 DSH 配置组合。
- 未验证：其他 DSH 版本、其他操作系统、浏览器版 DSH 及移动端布局。

## 许可与素材

- 原创代码与文档采用 **MIT**（Copyright (c) 2026 hamfreebird），见根目录 `LICENSE`。
- `assets/running-whale.png` 来自 MIT 许可的 `@deepseek-ai/dsh-client-ui-chat` 0.3.0-rc.5（Copyright (c) 2026 DeepSeek），许可见 `THIRD_PARTY_NOTICES.md`。
- `assets/columbina-wallpaper.jpg` **不在 MIT 许可范围内**：由项目发起人提供，原作者与来源不详，版权归原作者 / 权利人所有；仅作非商业粉丝分享。如您是权利人并希望移除，请通过 GitHub Issues 联系。
- 本项目是非官方粉丝作品，与 DeepSeek、HoYoverse / miHoYo 无关联；Columbina、原神及相关名称与角色权利归各自权利人所有。完整说明见 `THIRD_PARTY_NOTICES.md`。
