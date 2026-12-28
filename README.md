# Columbina Theme · 哥伦比娅主题

为 **DeepSeek Harness（DSH）Web GUI** 打造的月夜哥伦比娅主题：全窗壁纸、深靛蓝玻璃、冰蓝高光、银白文字，以及月相、星芒与一行诗句。

> 本项目是非官方粉丝作品，与 DeepSeek、HoYoverse / miHoYo 均无关联，也未获其赞助或认可。壁纸仅作非商业粉丝分享；原创代码许可证与素材权利范围不同，请先阅读[权利、素材与第三方许可](THIRD_PARTY_NOTICES.md)。

## DSH Plugin 收录授权

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information on the site.

## 特性

- **全窗壁纸**：壁纸固定铺满整个窗口，视觉焦点偏向角色；其上叠加深靛蓝薄纱，侧栏、中心区域和输入框使用半透明玻璃效果。开启主题时强制深色外观。
- **配色**：从月海蓝、冰蓝花、银白裙装与深靛发色提取颜色，包括深靛蓝玻璃、冰蓝高光、银白文字，以及用于诗句和星芒的少量暖金。
- **字体**：正文使用无衬线字体栈；Columbina 字标使用衬线字体；中文诗句使用楷体与衬线回退；代码保持等宽。主题开启期间会覆盖“外观”中的字体选择。
- **品牌与首页**：侧栏月牙标记、侧栏名称、首页标记和窗口标题统一为 Columbina 主题。新建空白会话时显示月相、`Columbina` 字标、副标题和“月光联系着你我，不论日夜”；界面文案提供简体中文与英文。
- **其余界面**：菜单使用磨砂玻璃，插件目录卡片有玻璃衬底，选中文本和输入光标使用冰蓝强调色。
- **侧栏切换**：仅在 Windows 桌面标题栏布局下，展开状态会隐藏遮挡月牙标识的“收起侧边栏”按钮；侧栏收起后保留可点击的展开按钮，`Ctrl+B` 仍可切换侧栏。
- **鲸鱼尾动画**：保留“深度求索中…”前的鲸鱼尾动画。主题携带与 DSH 0.4.0-rc.1 包内相同的未修改 APNG，并把动画遮罩指向可读取的包内资源（最初用于规避 DSH 0.3.0-rc.5 的宿主资源空响应问题）。
- **无额外运行依赖**：主题由 `client.js` 与宿主 React 提供，不需要 `npm install`、构建步骤或联网资源。

## 兼容性

| 插件版本 | DSH 范围 | 状态 |
| --- | --- | --- |
| **1.1.0（当前 `main`）** | `^0.4.0-rc.1` | 已验证 DSH 0.4.0-rc.1 / Windows |
| 1.0.0 | `^0.3.0-rc.5` | 旧版，仅支持 DSH 0.3.x；见 [v1.0.0 Release](https://github.com/hamfreebird/dsh-columbina-theme/releases/tag/v1.0.0) |

- **当前版本验证**：DeepSeek Harness **0.4.0-rc.1** / Windows。v1.1.0 在隔离 Web profile 中安装，并通过自动浏览器检查空白首页、插件管理页和主题样式；本机 DSH 0.4.0-rc.1 Windows 桌面版 profile 也已升级到 v1.1.0，并确认对话页渲染。
- **版本要求**：`package.json` 声明 `engines.dsh` 为 `^0.4.0-rc.1`。其他 DSH 版本和操作系统尚未验证。DSH 0.4 会拒绝 `engines.dsh: ^0.3.0-rc.5` 的旧版，请使用当前 `main` 的 v1.1.0。
- **DSH 0.4 兼容调整**：DSH 0.4 在根插槽外包了一层 `display: contents` 包装。v1.1.0 改用不依赖 `#root` 直接子级的 `:has()` 选择器，让全窗透明框、玻璃侧栏、中心区域遮罩和 Windows 标题栏样式继续生效。
- **升级风险**：主题使用当前版本的宿主插槽、`data-*` 属性和 `:has()` 选择器。DSH 升级后可能失效，届时可先停用主题并等待适配更新。
- **深色专用**：主题开启期间强制深色外观并覆盖字体选择；停用后恢复宿主的当前设置。
- **仅空白会话显示首页主视觉**：月相与 `Columbina` 字标只出现在新建的空白独立会话中，已有对话不会显示这组装饰。

## 安装

完整步骤、卸载与故障排查见 [INSTALL.zh-CN.md](INSTALL.zh-CN.md)。简要流程：

1. 将本仓库 `main`（v1.1.0）克隆或下载到固定目录；本仓库**根目录就是插件包**。现有 [v1.0.0 Release](https://github.com/hamfreebird/dsh-columbina-theme/releases/tag/v1.0.0) 安装包只适用于 DSH 0.3.0-rc.5，**不适用于 DSH 0.4.0-rc.1**。
2. 打开 DSH，进入 **插件 → 添加插件 → 安装第三方插件**。
3. 在“包名或地址”中填入插件文件夹的完整路径并安装；不要填 `.zip` 路径。你也可以直接填入 Git 地址 `https://github.com/hamfreebird/dsh-columbina-theme.git`，让 DSH 从 GitHub 安装（需要能访问 GitHub）。
4. 确认 **Columbina theme / 哥伦比娅主题** 已出现并启用。如果界面没有立即变化，按 **Ctrl+R** 重新加载页面；随后新建一个空白会话查看完整首页。

**从旧版迁移**：旧的本地版本包名是 `@local/dsh-columbina-skin`，从 v1.0.0 Release 安装的公开旧版包名是 `dsh-columbina-skin` 1.0.0。在同一个 DSH profile 中请先卸载旧的 Columbina 主题，再安装本仓库 `main` 的 v1.1.0，避免版本冲突或多个全窗主题同时启用。旧终端主题也应保持停用。

## 关闭与卸载

- 在 **插件** 中关闭 **Columbina theme / 哥伦比娅主题** 即可恢复标准外观；主题注册的样式、插槽和标题修改会一并移除。
- 如需卸载，在插件页卸载 **Columbina theme / 哥伦比娅主题**，随后可删除本地的插件目录。
- 如果停用或启用后界面没有立即刷新，按 **Ctrl+R** 重新加载一次。

## 仓库结构

```text
.
├─ client.js                # 主题样式与客户端逻辑
├─ index.js                 # 宿主侧空入口
├─ package.json             # DSH 插件清单
├─ cordis.patch.yml         # DSH 组合包补丁
├─ icon.svg                 # 插件图标
├─ locale/                  # 简体中文与英文界面文案
├─ assets/
│  ├─ columbina-wallpaper.jpg
│  └─ running-whale.png
├─ README.md
├─ INSTALL.zh-CN.md
├─ LICENSE                  # 原创代码与文档的 MIT 许可证
└─ THIRD_PARTY_NOTICES.md   # 壁纸、角色与第三方素材说明
```

## 许可证与素材

| 内容 | 授权 / 权利状态 |
| --- | --- |
| 本项目原创代码与文档 | **MIT**，Copyright (c) 2026 hamfreebird；见 [LICENSE](LICENSE)。 |
| `assets/running-whale.png` | **MIT**，Copyright (c) 2026 DeepSeek；来自 `@deepseek-ai/dsh-client-ui-chat` 0.4.0-rc.1（与 0.3.0-rc.5 中的对应文件逐字节一致），原样复制；完整许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。 |
| `assets/columbina-wallpaper.jpg` | **不在 MIT 许可范围内**。由项目发起人提供，原作者与来源不详，版权归原作者 / 权利人所有；仅随本项目作非商业粉丝分享，项目不主张版权，也不授予商业使用许可。 |
| Columbina / 原神角色元素、相关名称与商标 | 权利归 HoYoverse / miHoYo 及其他相关权利人所有；本项目仅在说明主题对象和兼容性时使用这些名称，不代表官方或获得认可。 |

**MIT 许可证只覆盖本项目作者创作的原创代码与文档。** 它不包含或再许可任何壁纸、角色或第三方素材。即使 MIT 允许商业使用代码，也不代表可以商业使用本仓库中的壁纸或角色内容；如需商业使用，请自行取得相应权利人的许可。若您是素材权利人并希望移除相关内容，请通过 [Issues](https://github.com/hamfreebird/dsh-columbina-theme/issues) 联系。

## English overview

Columbina Theme is an unofficial, fan-made theme for the DeepSeek Harness web GUI. It adds a full-window wallpaper, deep-indigo glass panels, ice-blue accents, silver-white type, a crescent mark, moon phases and a line of verse. The whale-tail animation shown while the assistant is working is preserved by bundling the same unmodified APNG from DSH and pointing the mask at the local asset.

- **Current version**: 1.1.0. Tested with DSH 0.4.0-rc.1 on Windows (isolated web profile with browser automation, plus the Windows Desktop app). The manifest declares `engines.dsh: ^0.4.0-rc.1`; other versions and operating systems are untested, and changes to DSH's UI may break the styling. The earlier 1.0.0 release supports only DSH `^0.3.0-rc.5`.
- **While enabled**, the theme forces dark appearance and overrides the host font choice. Disable the bundle to restore the host state.
- **Sidebar toggle on Windows**: in the expanded state, the collapse button at the titlebar's top-left is hidden because it overlaps the crescent brand mark. The expand button remains when the sidebar is collapsed, and `Ctrl+B` still toggles the sidebar.
- **Installation**: clone the `main` branch (v1.1.0) to a fixed directory and add the repository root as a local DSH plugin (Plugins → Add plugin → Install third-party plugin), or enter the repository's Git URL. The existing v1.0.0 release archive targets DSH 0.3.0-rc.5 only and must not be used with DSH 0.4.0-rc.1. No build step or npm dependency is required. See [INSTALL.zh-CN.md](INSTALL.zh-CN.md) for the full guide.
- **Licensing**: original code and documentation are MIT © 2026 hamfreebird. The wallpaper is **not** MIT-licensed: it was provided by the project initiator; its original author and source are unknown; copyright remains with its original author/rights holder, and it is included for non-commercial fan sharing only. `running-whale.png` is MIT © 2026 DeepSeek, copied unmodified from `@deepseek-ai/dsh-client-ui-chat` 0.4.0-rc.1 (byte-identical to the file in 0.3.0-rc.5). Columbina, Genshin Impact and DeepSeek Harness names and related rights belong to their respective owners. This project is not affiliated with or endorsed by DeepSeek or HoYoverse/miHoYo. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
