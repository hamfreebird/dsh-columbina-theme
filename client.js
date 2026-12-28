/**
 * Columbina theme — client half.
 *
 * A moonlit overlay for the whole Web GUI: the supplied wallpaper behind
 * deep-indigo glass, ice-blue accents, serif masthead, moon phases and verse.
 * Dark-only; no terminal styling, no ASCII art.
 */
window.__ModuleLoader__.load({
  id: 'dsh-columbina-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'columbina-skin';
    const WALLPAPER = require.asset('plugins/dsh-columbina-skin/assets/columbina-wallpaper.jpg');
    const WHALE = require.asset('plugins/dsh-columbina-skin/assets/running-whale.png');
    const SERIF = '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif';
    const KAI = '"KaiTi", "STKaiti", "Kaiti SC", "Noto Serif SC", "Songti SC", serif';
    const SANS = '"Segoe UI Variable Text", "Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif';
    const MONO = '"JetBrains Mono", "Cascadia Mono", "SF Mono", Consolas, "Liberation Mono", Menlo, monospace';

    const CSS = String.raw`
/* ==========================================================================
   Columbina theme — moonlit indigo glass, ice-blue accent, silver type.
   Token overrides are !important so the theme wins regardless of style order.
   ========================================================================== */

:root {
  color-scheme: dark !important;
}

html {
  background-color: #040718 !important;
  background-image:
    linear-gradient(180deg, rgba(2, 5, 20, 0.66) 0%, rgba(3, 7, 26, 0.24) 24%, rgba(3, 6, 24, 0.10) 52%, rgba(2, 5, 20, 0.58) 100%),
    radial-gradient(ellipse 88% 78% at 64% 38%, rgba(94, 132, 232, 0.08), rgba(2, 5, 20, 0) 66%),
    url("${WALLPAPER}");
  background-size: cover, cover, cover;
  background-position: center, center, 64% 32%;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

body {
  background: transparent !important;
  font-family: ${SANS} !important;
  color: var(--dsw-alias-label-primary);
  caret-color: #cfe0ff;
}

#root {
  background: transparent !important;
}

body,
body[data-ds-dark-theme] {
  --dsw-font-family: ${SANS} !important;
  --dsh-font-family-text-default: ${SANS} !important;
  --dsw-font-family-brand: ${SERIF} !important;
  --dsh-font-family-code-default: ${MONO} !important;
  --ds-font-family-code: ${MONO} !important;
  --dsw-radius-xs: 6px !important;
  --dsw-radius-sm: 10px !important;
  --dsw-radius-md: 14px !important;
  --dsw-radius-lg: 18px !important;
  --dsw-radius-xl: 24px !important;
  --dsw-radius-panel: 30px !important;

  --col-ink: #eef2ff;
  --col-ink-2: #b9c6ea;
  --col-ice: #9db8ff;
  --col-ice-2: #c7dcff;
  --col-gold: #f7da7c;
  --col-violet: #c9b5ff;

  --dsw-alias-bg-base: rgba(6, 11, 34, 0.46) !important;
  --dsw-alias-bg-document-preview: rgba(8, 14, 38, 0.60) !important;
  --dsw-alias-bg-document-selection: rgba(121, 160, 229, 0.34) !important;
  --dsw-alias-bg-presentation-stage: #040718 !important;
  --dsw-alias-label-document-preview: #b9c6ea !important;
  --dsw-alias-bg-layer-1: rgba(14, 22, 56, 0.56) !important;
  --dsw-alias-bg-layer-2: rgba(22, 33, 78, 0.58) !important;
  --dsw-alias-bg-layer-3: rgba(32, 46, 102, 0.60) !important;
  --dsw-alias-bg-overlay: rgba(12, 19, 48, 0.94) !important;
  --dsw-alias-bg-module-platform: rgba(17, 26, 64, 0.55) !important;
  --dsw-alias-bg-multi-select: rgba(30, 44, 96, 0.58) !important;
  --dsw-alias-bg-skeleton: rgba(170, 195, 255, 0.08) !important;
  --dsw-alias-bg-mask-1: rgba(2, 5, 20, 0.58) !important;
  --dsw-alias-bg-mask-2: rgba(2, 5, 20, 0.28) !important;
  --dsw-alias-bg-mask-3: rgba(2, 5, 20, 0.66) !important;
  --dsw-alias-bg-mask-photo: rgba(2, 5, 20, 0.92) !important;
  --dsw-alias-bg-mask-drop: rgba(8, 13, 38, 0.66) !important;

  --dsw-alias-border-inverted: rgba(173, 198, 255, 0.07) !important;
  --dsw-alias-border-inverted2: rgba(173, 198, 255, 0.09) !important;
  --dsw-alias-border-l1: rgba(173, 198, 255, 0.12) !important;
  --dsw-alias-border-l2-darkmode-thin: rgba(173, 198, 255, 0.11) !important;
  --dsw-alias-border-l2: rgba(173, 198, 255, 0.18) !important;
  --dsw-alias-border-l3: rgba(173, 198, 255, 0.26) !important;
  --dsw-alias-border-l4: rgba(173, 198, 255, 0.36) !important;
  --dsw-alias-border-selected: #a6c0ff !important;

  --dsw-alias-appearance-selected-fill: rgba(121, 160, 229, 0.22) !important;
  --dsw-alias-appearance-selected-border: #a6c0ff !important;
  --dsw-alias-interactive-bg-hover: rgba(160, 190, 255, 0.08) !important;
  --dsw-alias-interactive-bg-active: rgba(160, 190, 255, 0.14) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(160, 190, 255, 0.18) !important;
  --dsw-alias-interactive-bg-hover-solid: rgba(46, 63, 128, 0.50) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(255, 130, 150, 0.14) !important;
  --dsw-alias-json-tree-hover: rgba(160, 190, 255, 0.07) !important;

  --dsw-alias-label-primary: #eef2ff !important;
  --dsw-alias-label-secondary: #b9c6ea !important;
  --dsw-alias-label-tertiary: #8fa1cf !important;
  --dsw-alias-label-caption: #8798c6 !important;
  --dsw-alias-label-dimmed: #3f4d78 !important;
  --dsw-alias-label-primary-dimmed: #d6defb !important;
  --dsw-alias-label-primary-bluish: #c7d8ff !important;
  --dsw-alias-label-primary-foreground: #061029 !important;
  --dsw-alias-label-primary-inverted: #0a1230 !important;
  --dsw-alias-label-on-color: #f5f8ff !important;
  --dsw-alias-label-shimmer: rgba(232, 240, 255, 0.32) !important;
  --dsw-alias-label-deep-diving: #a9c4ff !important;
  --dsw-alias-label-deep-diving-shimmer: rgba(169, 196, 255, 0.35) !important;
  --dsw-alias-menu-icon: #d6defb !important;

  --dsw-alias-brand-primary: #a9c3ff !important;
  --dsw-alias-brand-text: #eef2ff !important;
  --dsw-alias-brand-primary-invert: #0a1230 !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #8fb0ff !important;
  --dsw-alias-button-primary-fill: #a9c3ff !important;
  --dsw-alias-button-primary-hover: #c9dbff !important;
  --dsw-alias-button-primary-dimmed: rgba(120, 145, 215, 0.28) !important;
  --dsw-alias-button-info-fill: #8fb0ff !important;
  --dsw-alias-button-info-hover: #a9c3ff !important;
  --dsw-alias-button-elevated-fill: rgba(34, 47, 102, 0.72) !important;
  --dsw-alias-button-floating-fill: rgba(18, 28, 64, 0.82) !important;
  --dsw-alias-button-floating-hover: rgba(38, 55, 116, 0.82) !important;
  --dsw-alias-button-contrast-fill: #eef2ff !important;
  --dsw-alias-button-ghost-active-border: rgba(170, 195, 255, 0.50) !important;
  --dsw-alias-button-ghost-active-fill: rgba(121, 160, 229, 0.18) !important;
  --dsw-alias-button-ghost-active-hover: rgba(121, 160, 229, 0.28) !important;
  --dsw-alias-button-tool-bar-fill-invisible: rgba(4, 8, 24, 0.45) !important;
  --dsw-alias-button-tool-bar-fill: rgba(20, 32, 74, 0.60) !important;
  --dsw-alias-button-tool-bar-hover: rgba(34, 52, 108, 0.75) !important;

  --dsw-alias-link: #b7d0ff !important;
  --dsw-alias-state-business-primary: #9fbaff !important;
  --dsw-alias-state-business-tertiary: rgba(121, 160, 229, 0.20) !important;
  --dsw-alias-state-success-primary: #7fe0b0 !important;
  --dsw-alias-state-success-secondary: #9aefc4 !important;
  --dsw-alias-state-success-tertiary: rgba(127, 224, 176, 0.14) !important;
  --dsw-alias-state-error-primary: #ff9aa8 !important;
  --dsw-alias-state-error-secondary: #ffb4bf !important;
  --dsw-alias-state-warn-primary: #f7da7c !important;
  --dsw-alias-state-warn-label: #ffe7a8 !important;
  --dsw-alias-state-warn-secondary: #ffe7a8 !important;
  --dsw-alias-state-warn-tertiary: rgba(247, 218, 124, 0.14) !important;
  --dsw-alias-state-idle-primary: #52618f !important;
  --dsw-alias-state-done-primary: #c9b5ff !important;

  --dsw-alias-menu-group-header-fill: rgba(10, 16, 42, 0.95) !important;
  --dsw-alias-tooltip-bg: rgba(14, 22, 54, 0.97) !important;
  --dsw-alias-tooltip-label: #eef2ff !important;
  --dsw-alias-tooltip-key-bg: rgba(255, 255, 255, 0.14) !important;
  --dsw-alias-toast-bg: rgba(14, 22, 54, 0.97) !important;
  --dsw-alias-toast-label: #eef2ff !important;
  --dsw-alias-toast-action: #b7d0ff !important;
  --dsw-alias-hovercard-bg: rgba(10, 18, 46, 0.97) !important;
  --dsw-alias-hovercard-label-primary: #f2f5ff !important;
  --dsw-alias-hovercard-label-secondary: #b9c6ea !important;
  --dsw-alias-hovercard-label-tertiary: #8fa1cf !important;
  --dsw-alias-hovercard-state-done: #c9b5ff !important;
  --dsw-alias-hovercard-state-error: #ffb4bf !important;

  --dsw-alias-illustration-background: rgba(16, 25, 60, 0.60) !important;
  --dsw-alias-illustration-backing: rgba(40, 58, 120, 0.50) !important;
  --dsw-alias-illustration-detail: rgba(90, 115, 185, 0.55) !important;
  --dsw-alias-illustration-inset: rgba(40, 58, 120, 0.50) !important;
  --dsw-alias-illustration-shadow: rgba(40, 58, 120, 0.50) !important;
  --dsw-alias-illustration-surface: rgba(32, 48, 104, 0.55) !important;

  --dsw-alias-markdown-citation: rgba(121, 160, 229, 0.18) !important;
  --dsw-alias-markdown-code-block: rgba(4, 9, 28, 0.60) !important;
  --dsw-alias-markdown-code-block-banner: rgba(22, 34, 80, 0.60) !important;
  --dsw-alias-markdown-code-segment-selected: rgba(121, 160, 229, 0.30) !important;
  --dsw-alias-markdown-code-segment-unselected: rgba(6, 12, 38, 0.50) !important;
  --dsw-alias-markdown-inline-code: rgba(121, 160, 229, 0.16) !important;
  --dsw-alias-markdown-placeholder: rgba(121, 160, 229, 0.12) !important;
  --dsw-alias-markdown-tag: rgba(121, 160, 229, 0.20) !important;
  --dsw-alias-turn-trigger-bg: rgba(121, 160, 229, 0.12) !important;
  --dsw-alias-turn-trigger-bg-hover: rgba(121, 160, 229, 0.20) !important;

  --dsw-alias-card-fill: rgba(16, 25, 60, 0.52) !important;
  --dsw-alias-card-fill-hover: rgba(26, 39, 92, 0.58) !important;
  --dsw-alias-card-tile-fill: rgba(255, 255, 255, 0.05) !important;
  --dsw-alias-scrollbar-bg-l1: rgba(160, 190, 255, 0.22) !important;
  --dsw-alias-scrollbar-bg-l2: rgba(160, 190, 255, 0.24) !important;
  --dsw-alias-scrollbar-hover-l1: rgba(180, 206, 255, 0.40) !important;
  --dsw-alias-scrollbar-hover-l2: rgba(180, 206, 255, 0.44) !important;

  --dsw-alias-chart-messages: #9fbaff !important;
  --dsw-alias-chart-system: #8fa1cf !important;
  --dsw-alias-chart-tools: #c9b5ff !important;
  --dsw-alias-trajectory-accent: #9fbaff !important;
  --dsw-alias-code-diff-added: rgba(127, 224, 176, 0.12) !important;
  --dsw-alias-code-diff-deleted: rgba(255, 154, 168, 0.12) !important;
  --dsw-alias-file-diff-added-bg: rgba(42, 94, 76, 0.55) !important;
  --dsw-alias-file-diff-added-gutter: rgba(30, 70, 58, 0.55) !important;
  --dsw-alias-file-diff-added-marker: #7fe0b0 !important;
  --dsw-alias-file-diff-deleted-bg: rgba(96, 48, 60, 0.55) !important;
  --dsw-alias-file-diff-deleted-gutter: rgba(70, 34, 46, 0.55) !important;
  --dsw-alias-file-diff-deleted-marker: #ff9aa8 !important;

  --dsw-alias-switch-thumb: #c7dcff !important;
  --dsw-alias-json-tree-icon: #8fa1cf !important;
  --dsw-alias-json-tree-keyword: #a9c4ff !important;
  --dsw-alias-json-tree-number: #f7da7c !important;
  --dsw-alias-json-tree-property: #c9b5ff !important;
  --dsw-alias-json-tree-punctuation: #d6defb !important;
  --dsw-alias-json-tree-string: #9aefc4 !important;

  --dsw-alias-onboarding-accent: #a9c3ff !important;
  --dsw-alias-onboarding-card-fill: rgba(14, 22, 56, 0.72) !important;
  --dsw-alias-onboarding-checkbox-border: rgba(173, 198, 255, 0.40) !important;
  --dsw-alias-onboarding-secondary-fill: rgba(28, 42, 94, 0.60) !important;

  --dsw-menu-surface-fill: rgba(9, 15, 42, 0.90) !important;
  --dsw-specific-menu: rgba(9, 15, 42, 0.92) !important;
  --dsw-menu-backdrop-filter: blur(28px) saturate(140%) !important;
  --dsw-mask-blur: blur(16px) !important;

  --dsw-specific-bubble: rgba(46, 64, 124, 0.42) !important;
  --dsw-specific-bubble-highlight: rgba(121, 160, 229, 0.30) !important;
  --dsw-specific-file-upload-track: rgba(0, 0, 0, 0.22) !important;
  --dsw-specific-guide-hero: rgba(18, 28, 66, 0.58) !important;
  --dsw-specific-sidebar-right-flash: #a9c3ff !important;
  --dsw-specific-input-major: rgba(10, 17, 44, 0.66) !important;
  --dsw-specific-login-input: rgba(8, 14, 38, 0.58) !important;
  --dsw-specific-selector: rgba(121, 160, 229, 0.16) !important;
  --dsw-specific-sidebar-fill: rgba(4, 8, 26, 0.66) !important;
  --dsw-specific-sidebar-nav-item-active-accent: rgba(121, 160, 229, 0.16) !important;
  --dsw-specific-sidebar-nav-item-active: rgba(121, 160, 229, 0.20) !important;
  --dsw-specific-tip: rgba(20, 32, 72, 0.70) !important;
}

/* ---------- window chrome and glass ---------- */
#root div:has(> [data-shell-bottom]) {
  background: rgba(2, 5, 20, 0.05) !important;
}

#root div:has(> [data-slot="sidebar"]) {
  background: linear-gradient(180deg, rgba(4, 8, 26, 0.74) 0%, rgba(4, 8, 26, 0.60) 100%) !important;
  -webkit-backdrop-filter: blur(26px) saturate(1.18);
  backdrop-filter: blur(26px) saturate(1.18);
  border-right: 1px solid rgba(173, 198, 255, 0.14) !important;
}

#root div:has(> div > [data-slot="main"]) {
  background: linear-gradient(180deg, rgba(5, 10, 30, 0.44) 0%, rgba(5, 10, 30, 0.30) 34%, rgba(4, 8, 28, 0.46) 100%) !important;
}

html[data-windows-titlebar] #root div:has(> [data-shell-bottom])::before {
  background: linear-gradient(90deg, rgba(4, 7, 22, 0.94) 0%, rgba(7, 12, 34, 0.88) 55%, rgba(4, 7, 22, 0.92) 100%) !important;
  -webkit-backdrop-filter: blur(24px) saturate(1.1);
  backdrop-filter: blur(24px) saturate(1.1);
}

/* On Windows the titlebar parks the sidebar toggle at the top-left, over the
   crescent brand mark. Hide only the expanded-state collapse button; the
   collapsed-state expand control and the host's Ctrl+B shortcut stay available. */
html[data-windows-titlebar] #root div:has(> [data-shell-bottom]):not([data-sidebar-collapsed]) [data-sidebar-toggle] {
  display: none !important;
}

/* A collapsed sidebar is zero-width and overflow-hidden. Its backdrop-filter
   would make that column the containing block for the fixed expand button and
   clip the button away; drop the filter only in this state so it stays usable. */
html[data-windows-titlebar] #root div:has(> [data-shell-bottom])[data-sidebar-collapsed] div:has(> [data-slot="sidebar"]) {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}

[data-composer-card] {
  background: linear-gradient(180deg, rgba(16, 26, 60, 0.66) 0%, rgba(8, 14, 38, 0.76) 100%) !important;
  -webkit-backdrop-filter: blur(26px) saturate(1.2);
  backdrop-filter: blur(26px) saturate(1.2);
  box-shadow: 0 18px 50px -20px rgba(2, 5, 20, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
}

/* The chat's running-turn whale is an APNG mask whose packaged file name
   contains an @; the host asset route cannot stream it in this build. Serve
   the same animation from this bundle so the whale tail keeps moving. */
[class*="runningWhaleAnimated"] {
  -webkit-mask-image: url("${WHALE}") !important;
  mask-image: url("${WHALE}") !important;
  -webkit-mask-position: center !important;
  mask-position: center !important;
  -webkit-mask-size: 100% 100% !important;
  mask-size: 100% 100% !important;
  -webkit-mask-repeat: no-repeat !important;
  mask-repeat: no-repeat !important;
  -webkit-mask-mode: alpha !important;
  mask-mode: alpha !important;
}

/* Directory cards (Plugins and friends) sit on a glass sheet too. */
[data-plugin-item],
[data-plugin-package] {
  background: linear-gradient(180deg, rgba(13, 21, 52, 0.58) 0%, rgba(8, 14, 38, 0.42) 100%) !important;
  -webkit-backdrop-filter: blur(10px) saturate(1.1);
  backdrop-filter: blur(10px) saturate(1.1);
  box-shadow: inset 0 0 0 1px rgba(173, 198, 255, 0.10), 0 18px 45px -32px rgba(2, 5, 20, 0.9);
}

@media (hover: hover) {
  [data-plugin-item]:hover,
  [data-plugin-package]:hover {
    background: linear-gradient(180deg, rgba(24, 36, 82, 0.64) 0%, rgba(13, 22, 58, 0.50) 100%) !important;
  }
}

/* The official home whale is a different brand ornament; the wallpaper is the art here. */
[data-home-whale] {
  display: none !important;
}

::selection {
  background: rgba(157, 184, 255, 0.42);
  color: #ffffff;
}

/* ---------- sidebar brand ---------- */
.col-brand-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${SERIF};
  font-size: 21px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.09em;
  color: #f2f5ff;
  white-space: nowrap;
}

.col-brand-star {
  font-size: 10px;
  line-height: 1;
  color: var(--col-gold);
  text-shadow: 0 0 10px rgba(247, 218, 124, 0.45);
}

/* ---------- blank-home masthead ---------- */
.col-hero {
  position: relative;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  max-width: 100%;
  padding: 26px 24px 2px;
  overflow: hidden;
  text-align: center;
  color: var(--col-ink);
  text-shadow: 0 2px 22px rgba(2, 5, 20, 0.85), 0 1px 2px rgba(2, 5, 20, 0.7);
  user-select: none;
  pointer-events: none;
  animation: col-hero-in 700ms ease-out both;
}

.col-hero-moons {
  width: clamp(180px, 22vw, 260px);
  height: auto;
  margin: 0 0 8px;
  color: #c7dcff;
  opacity: 0.92;
  filter: drop-shadow(0 0 12px rgba(140, 180, 255, 0.35));
}

.col-hero-eyebrow {
  margin: 0 0 2px;
  font-family: ${SERIF};
  font-size: 12px;
  line-height: 1.8;
  letter-spacing: 0.42em;
  text-indent: 0.42em;
  text-transform: uppercase;
  color: #b9c6ea;
}

.col-hero-title {
  margin: 0;
  font-family: ${SERIF};
  font-size: clamp(44px, 4.2vw, 76px);
  font-weight: 400;
  line-height: 1.02;
  letter-spacing: 0.10em;
  text-indent: 0.10em;
  color: #f4f7ff;
  text-shadow: 0 0 36px rgba(140, 175, 255, 0.35), 0 3px 30px rgba(2, 5, 20, 0.70);
}

.col-hero-sub {
  margin: 6px 0 0;
  font-family: ${SERIF};
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: 0.26em;
  text-indent: 0.26em;
  color: #c9d5f7;
}

.col-hero-rule {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(320px, 50vw);
  margin: 14px 0 10px;
  line-height: 1;
}

.col-hero-rule::before,
.col-hero-rule::after {
  content: "";
  flex: 1;
  height: 1px;
}

.col-hero-rule::before {
  background: linear-gradient(90deg, rgba(199, 220, 255, 0), rgba(199, 220, 255, 0.65));
}

.col-hero-rule::after {
  background: linear-gradient(90deg, rgba(199, 220, 255, 0.65), rgba(199, 220, 255, 0));
}

.col-hero-star {
  font-size: 10px;
  color: var(--col-gold);
  text-shadow: 0 0 12px rgba(247, 218, 124, 0.55);
}

.col-hero-verse {
  margin: 0;
  font-family: ${KAI};
  font-size: 15px;
  line-height: 1.7;
  letter-spacing: 0.12em;
  text-indent: 0.12em;
  color: #f7e7b0;
}

@keyframes col-hero-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

/* ---------- default hero headline, quieted ---------- */
div:has(> span > [data-slot="conversation.hero.brand.mark"]) {
  column-gap: 10px !important;
  font-family: ${SERIF} !important;
  font-size: 21px !important;
  font-weight: 400 !important;
  line-height: 28px !important;
  letter-spacing: 0.05em !important;
  color: #c3cff1 !important;
  text-shadow: 0 2px 18px rgba(2, 5, 20, 0.8);
}

div:has(> span > [data-slot="conversation.hero.brand.mark"]) > span:nth-child(2) > span:nth-child(2) {
  display: none !important;
}

/* ---------- responsive ---------- */
@media (max-height: 820px) {
  .col-hero { padding-top: 14px; }
  .col-hero-moons { width: clamp(160px, 20vw, 220px); margin-bottom: 5px; }
  .col-hero-title { font-size: clamp(36px, 3.5vw, 56px); }
  .col-hero-rule { margin: 9px 0 7px; }
  .col-hero-verse { font-size: 14px; }
}

@media (max-height: 640px) {
  .col-hero { padding-top: 4px; }
  .col-hero-moons,
  .col-hero-eyebrow,
  .col-hero-sub,
  .col-hero-rule,
  .col-hero-verse { display: none; }
  .col-hero-title { font-size: 36px; }
}

@media (max-width: 760px) {
  .col-hero { padding-left: 12px; padding-right: 12px; }
  .col-hero-sub { letter-spacing: 0.14em; text-indent: 0.14em; }
}

@media (prefers-reduced-motion: reduce) {
  .col-hero { animation: none; }
}
`;
    /* ---------- decorative pieces ---------- */

    /** Original crescent-and-star mark used for the sidebar and hero brand slots. */
    function CrescentMark({ size = 24 }) {
      const raw = React.useId();
      const id = 'colmark' + raw.replace(/[^a-zA-Z0-9]/g, '');
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 32 32',
          fill: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
          className: 'col-mark',
        },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: id + 'g', x1: '0', y1: '0', x2: '1', y2: '1' },
            h('stop', { offset: '0%', stopColor: '#f8fbff' }),
            h('stop', { offset: '100%', stopColor: '#86a8ff' }),
          ),
          h(
            'mask',
            { id: id + 'm' },
            h('rect', { width: 32, height: 32, fill: '#000' }),
            h('circle', { cx: 15, cy: 17, r: 12, fill: '#fff' }),
            h('circle', { cx: 22, cy: 11, r: 10.6, fill: '#000' }),
          ),
        ),
        h('circle', { cx: 15, cy: 17, r: 12, fill: 'url(#' + id + 'g)', mask: 'url(#' + id + 'm)' }),
        h('path', { d: 'M25 4l1.35 3.15L29.5 8.5l-3.15 1.35L25 13l-1.35-3.15L20.5 8.5l3.15-1.35z', fill: '#f7da7c' }),
        h('circle', { cx: 15, cy: 29.5, r: 1.15, fill: '#f7da7c', opacity: 0.85 }),
      );
    }

    /**
     * Eight moon phases as one thin inline SVG. Masks cut the lit shape out of
     * each disc so the glass behind shows through the dark side.
     */
    function MoonPhases({ className }) {
      const raw = React.useId();
      const uid = 'colmoons' + raw.replace(/[^a-zA-Z0-9]/g, '');
      const xs = [16, 44, 72, 100, 128, 156, 184, 212];
      const cy = 12;
      const r = 6.3;
      const kinds = ['new', 'crescent', 'quarter', 'gibbous', 'full', 'gibbous', 'quarter', 'crescent'];
      const dirs = [1, 1, 1, 1, 1, -1, -1, -1];
      const defs = [];
      const fills = [];
      const rings = [];
      for (let i = 0; i < xs.length; i++) {
        const x = xs[i];
        const kind = kinds[i];
        const dir = dirs[i];
        rings.push(h('circle', {
          key: 'ring' + i,
          cx: x,
          cy,
          r,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1,
          strokeOpacity: kind === 'new' ? 0.6 : 0.26,
        }));
        if (kind === 'new') continue;
        if (kind === 'full') {
          fills.push(h('circle', { key: 'full' + i, cx: x, cy, r, fill: 'currentColor' }));
          continue;
        }
        const id = uid + i;
        const cut = [
          h('rect', { key: 'bg', x: 0, y: 0, width: 228, height: 24, fill: '#000' }),
          h('circle', { key: 'disc', cx: x, cy, r, fill: '#fff' }),
        ];
        if (kind === 'crescent') {
          cut.push(h('circle', { key: 'cut', cx: x - dir * 4.0, cy, r: 5.6, fill: '#000' }));
        } else if (kind === 'gibbous') {
          cut.push(h('circle', { key: 'cut', cx: x - dir * 4.6, cy, r: 4.2, fill: '#000' }));
        } else {
          cut.push(h('rect', {
            key: 'cut',
            x: dir > 0 ? x - r : x,
            y: cy - r,
            width: r,
            height: r * 2,
            fill: '#000',
          }));
        }
        defs.push(h('mask', { key: 'mask' + i, id, maskUnits: 'userSpaceOnUse' }, cut));
        fills.push(h('circle', { key: 'fill' + i, cx: x, cy, r, fill: 'currentColor', mask: 'url(#' + id + ')' }));
      }
      return h(
        'svg',
        {
          viewBox: '0 0 228 24',
          role: 'presentation',
          'aria-hidden': 'true',
          focusable: 'false',
          className: 'col-moons' + (className ? ' ' + className : ''),
        },
        h('defs', null, defs),
        rings,
        fills,
      );
    }

    /* ---------- slots ---------- */

    function SidebarBrand() {
      return h(
        'span',
        { className: 'col-brand-name' },
        h('span', null, 'Columbina'),
        h('span', { className: 'col-brand-star', 'aria-hidden': 'true' }, '✦'),
      );
    }

    /** The blank-home masthead; renders in flow above the scroll body, hero only. */
    function HeroMasthead(props) {
      const t = props.t;
      return h(
        React.Fragment,
        null,
        props.hero
          ? h(
            'section',
            { className: 'col-hero', 'aria-label': 'Columbina' },
            h(MoonPhases, { className: 'col-hero-moons' }),
            h('p', { className: 'col-hero-eyebrow' }, t('eyebrow')),
            h('p', { className: 'col-hero-title' }, 'Columbina'),
            h('p', { className: 'col-hero-sub' }, t('subtitle')),
            h(
              'div',
              { className: 'col-hero-rule', 'aria-hidden': 'true' },
              h('span', { className: 'col-hero-star' }, '✦'),
            ),
            h('p', { className: 'col-hero-verse' }, t('verse')),
          )
          : null,
        props.children,
      );
    }

    /* ---------- plugin ---------- */
    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = 'dsh-columbina-skin';
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return () => { tag.remove(); };
        }, 'columbina-skin: stylesheet');

        ctx.effect(
          () => ctx.locale.register(NS, {
            en: {
              eyebrow: 'The Damselette',
              subtitle: 'Maiden of the Moon · Columbina Hyposelenia',
              verse: 'Moonlight binds you and me, night and day',
            },
            zh: {
              eyebrow: '空月归乡',
              subtitle: '月之少女 · 哥伦比娅·希珀塞莱尼娅',
              verse: '月光联系着你我，不论日夜',
            },
          }),
          'columbina-skin: dictionaries',
        );
        const t = ctx.locale.bind(NS);

        // Dark-only: mirror the host's own dark projection while this theme is active.
        ctx.effect(() => {
          const body = document.body;
          const root = document.documentElement;
          const enforce = () => {
            if (!body.hasAttribute('data-ds-dark-theme')) body.setAttribute('data-ds-dark-theme', '');
            if (root.getAttribute('data-ds-theme-source') !== 'dark') root.setAttribute('data-ds-theme-source', 'dark');
            if (root.style.getPropertyValue('color-scheme') !== 'dark') root.style.setProperty('color-scheme', 'dark');
          };
          enforce();
          const observer = new MutationObserver(enforce);
          observer.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
          observer.observe(root, { attributes: true, attributeFilter: ['data-ds-theme-source', 'style'] });
          return () => {
            observer.disconnect();
            // Re-project the host's current snapshot, not the state found at load.
            let scheme = body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light';
            let source = scheme;
            try {
              const snapshot = ctx.theme.getTheme();
              scheme = snapshot.active.colorScheme;
              source = snapshot.preference === 'system' ? 'system' : scheme;
            } catch {}
            if (scheme === 'dark') body.setAttribute('data-ds-dark-theme', '');
            else body.removeAttribute('data-ds-dark-theme');
            root.setAttribute('data-ds-theme-source', source);
            root.style.colorScheme = scheme;
          };
        }, 'columbina-skin: dark appearance');

        // The window title is part of the brand too.
        ctx.effect(() => {
          const applyTitle = () => {
            const current = document.title;
            if (!current.includes('DeepSeek Harness')) return;
            document.title = current.split('DeepSeek Harness').join('Columbina');
          };
          applyTitle();
          const titleEl = document.querySelector('title');
          const observer = new MutationObserver(applyTitle);
          if (titleEl !== null) observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
          return () => {
            observer.disconnect();
            if (document.title.endsWith(' — Columbina')) {
              document.title = document.title.slice(0, -' — Columbina'.length) + ' — DeepSeek Harness';
            } else if (document.title === 'Columbina') {
              document.title = 'DeepSeek Harness';
            }
          };
        }, 'columbina-skin: window title');

        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark',
          priority: -1,
        }, props => h(CrescentMark, { size: props.size })));

        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name',
          priority: -1,
        }, SidebarBrand));

        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark',
          priority: -1,
        }, props => h(CrescentMark, { size: props.size })));

        ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
          name: 'conversation.hero.frame',
          id: 'columbina-hero',
          order: 100,
        }, props => h(HeroMasthead, { ...props, t })));
      },
    };
  },
});
