<template><view /></template>

<style>
page {
  --fmp-ui-bezier: cubic-bezier(0.4, 0, 0.2, 1);
  --fmp-ui-bezier-ease-out: cubic-bezier(0, 0, 0.2, 1);
  --fmp-ui-bezier-ease-in: cubic-bezier(0.4, 0, 1, 1);
  --fmp-ui-primary-color: #18a058;
  --fmp-ui-primary-color-pressed: #0c7a43;
  --fmp-ui-info-color: #2080f0;
  --fmp-ui-success-color: #18a058;
  --fmp-ui-warning-color: #f0a020;
  --fmp-ui-error-color: #d03050;
  --fmp-ui-border-color: rgb(224, 224, 230);
  --fmp-ui-text-color: rgb(51, 54, 57);
  --fmp-ui-surface: #ffffff;
  --fmp-ui-radius: 6px;
  --fmp-ui-radius-small: 4px;

  --sc-bg: #f4f6f9;
  --sc-surface: #ffffff;
  --sc-surface-soft: #f6f8fb;
  --sc-border: #e6eaf0;
  --sc-border-subtle: #eff2f6;
  --sc-text: #181c20;
  --sc-text-2: #5b636e;
  --sc-text-3: #8c95a3;
  --sc-accent: #18a058;
  --sc-accent-soft: rgba(24, 160, 88, 0.11);
  --sc-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);

  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background: #f4f6f9;
  color: #181c20;
  font-size: 14px;
  line-height: 1.5;
}

.showcase-shell {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--sc-bg);
  color: var(--sc-text);
}

.showcase-shell--dark {
  --fmp-ui-primary-color: #63e2b7;
  --fmp-ui-primary-color-pressed: #7fe7c4;
  --fmp-ui-border-color: rgba(255, 255, 255, 0.16);
  --fmp-ui-text-color: rgba(255, 255, 255, 0.88);
  --fmp-ui-surface: #18181c;

  --sc-bg: #101014;
  --sc-surface: #18181c;
  --sc-surface-soft: #222228;
  --sc-border: #2a2a32;
  --sc-border-subtle: #23232a;
  --sc-text: rgba(255, 255, 255, 0.92);
  --sc-text-2: rgba(255, 255, 255, 0.65);
  --sc-text-3: rgba(255, 255, 255, 0.44);
  --sc-accent: #63e2b7;
  --sc-accent-soft: rgba(99, 226, 183, 0.14);
  --sc-shadow: 0 2px 12px rgba(0, 0, 0, 0.28);
}

.showcase-scroll {
  flex: 1;
  width: 100%;
  height: 0;
  min-height: 0;
  box-sizing: border-box;
}

.showcase-safe-bottom {
  height: 36px;
  flex-shrink: 0;
}

.demo-page {
  box-sizing: border-box;
  padding: 14px 16px 24px;
}

.demo-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  color: var(--sc-accent);
}

.demo-heading {
  display: block;
  margin: 4px 0 14px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--sc-text);
}

.demo-copy {
  display: block;
  margin: 6px 0 12px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--sc-text-2);
}

.demo-card {
  box-sizing: border-box;
  margin: 0 0 12px;
  padding: 16px;
  border-radius: 14px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  box-shadow: var(--sc-shadow);
}

.demo-section-title {
  display: block;
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--sc-text);
}

.demo-result {
  display: block;
  margin-top: 12px;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--sc-surface-soft);
  border: 1px solid var(--sc-border-subtle);
  font-size: 12px;
  color: var(--sc-text-2);
}

.demo-link {
  display: block;
  padding: 10px 0;
  color: var(--sc-accent);
}

.demo-code {
  display: block;
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.65;
  color: var(--sc-text);
  word-break: break-all;
}

.demo-tile {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
}

.demo-dark-swatch {
  padding: 12px;
  border-radius: 10px;
  background: linear-gradient(135deg, #12232e 0%, #1d3a2f 100%);
}

/* Pinned Home Header */
.showcase-header {
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 10px 16px 10px;
  background: var(--sc-surface);
  border-bottom: 1px solid var(--sc-border);
}

.showcase-brand-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.showcase-brand {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 9px;
}

.showcase-logo-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #36ad6a 0%, #18a058 55%, #0c7a43 100%);
  box-shadow: 0 3px 8px rgba(24, 160, 88, 0.25);
}

.showcase-logo-glyph {
  font-size: 17px;
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
}

.showcase-brand-meta {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  column-gap: 6px;
}

.showcase-brand-name {
  font-size: 17px;
  font-weight: 700;
  color: var(--sc-text);
}

.showcase-brand-ver {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--sc-accent-soft);
  font-size: 10px;
  font-weight: 600;
  color: var(--sc-accent);
}

.showcase-theme-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 4px;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--sc-surface-soft);
  border: 1px solid var(--sc-border);
}

.showcase-theme-btn__text {
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-text);
}

/* Search Bar */
.showcase-search {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  height: 38px;
  padding: 0 11px;
  border-radius: 10px;
  background: var(--sc-surface-soft);
  border: 1px solid var(--sc-border);
  transition: border-color 0.18s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-search--focused {
  background: var(--sc-surface);
  border-color: var(--sc-accent);
}

.showcase-search__icon {
  margin-right: 7px;
  font-size: 14px;
  color: var(--sc-text-3);
}

.showcase-search__input {
  flex: 1;
  height: 36px;
  font-size: 13px;
  color: var(--sc-text);
}

.showcase-search__placeholder {
  color: var(--sc-text-3);
}

.showcase-search__count {
  margin-left: 6px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--sc-accent-soft);
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-accent);
}

.showcase-search__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: 6px;
  border-radius: 999px;
  background: var(--sc-border);
}

.showcase-search__clear-text {
  font-size: 13px;
  line-height: 1;
  color: var(--sc-text-2);
}

/* Horizontal Category Strip */
.showcase-cat-scroll {
  width: 100%;
  height: 36px;
  margin-top: 9px;
  display: flex;
  flex-direction: row;
  white-space: nowrap;
  box-sizing: border-box;
}

.showcase-cat {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 30px;
  margin-right: 7px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--sc-surface-soft);
  border: 1px solid var(--sc-border);
  transition: background-color 0.16s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.16s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-cat--active {
  background: #18a058;
  border-color: #18a058;
}

.showcase-cat--pressed {
  opacity: 0.72;
}

.showcase-cat__label {
  font-size: 12px;
  font-weight: 500;
  color: var(--sc-text-2);
}

.showcase-cat__label--active {
  color: #ffffff;
  font-weight: 600;
}

/* Home Hero Banner (Direct child of scroll-view) */
.showcase-hero {
  box-sizing: border-box;
  margin: 12px 16px 12px;
  padding: 18px 18px 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0b6e4f 0%, #18a058 56%, #36ad6a 100%);
  box-shadow: 0 8px 20px rgba(24, 160, 88, 0.22);
}

.showcase-hero__eyebrow {
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  color: rgba(255, 255, 255, 0.84);
}

.showcase-hero__title {
  display: block;
  margin-top: 5px;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  color: #ffffff;
}

.showcase-hero__desc {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.88);
}

.showcase-stats {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

.showcase-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.showcase-stat__num {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  color: #ffffff;
}

.showcase-stat__label {
  margin-top: 2px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.82);
}

/* Featured Flagship Demos Horizontal Strip */
.showcase-featured {
  box-sizing: border-box;
  margin: 0 0 12px;
  padding: 0 16px;
}

.showcase-featured__head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.showcase-featured__title {
  font-size: 13px;
  font-weight: 700;
  color: var(--sc-text);
}

.showcase-featured__sub {
  font-size: 11px;
  color: var(--sc-text-3);
}

.showcase-featured-scroll {
  width: 100%;
  height: 106px;
  display: flex;
  flex-direction: row;
  white-space: nowrap;
  box-sizing: border-box;
}

.showcase-feat-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-shrink: 0;
  width: 148px;
  height: 98px;
  margin-right: 10px;
  padding: 12px;
  border-radius: 13px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  box-shadow: var(--sc-shadow);
  box-sizing: border-box;
}

.showcase-feat-card__top {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.showcase-feat-card__tag {
  padding: 2px 7px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
}

.showcase-feat-card__tag--emerald {
  background: rgba(24, 160, 88, 0.14);
  color: #18a058;
}

.showcase-feat-card__tag--blue {
  background: rgba(32, 128, 240, 0.14);
  color: #2080f0;
}

.showcase-feat-card__tag--amber {
  background: rgba(240, 160, 32, 0.16);
  color: #d9820b;
}

.showcase-feat-card__tag--purple {
  background: rgba(124, 58, 237, 0.14);
  color: #7c3aed;
}

.showcase-feat-card__arrow {
  font-size: 15px;
  color: var(--sc-text-3);
}

.showcase-feat-card__name {
  display: block;
  margin-top: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--sc-text);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.showcase-feat-card__desc {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--sc-text-2);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Category Section Cards (Direct children of scroll-view) */
.showcase-group {
  box-sizing: border-box;
  margin: 0 16px 12px;
  padding: 12px 14px 6px;
  border-radius: 14px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  box-shadow: var(--sc-shadow);
}

.showcase-group__head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--sc-border-subtle);
}

.showcase-group__head-left {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 7px;
}

.showcase-group__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--sc-accent);
}

.showcase-group__title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--sc-text);
}

.showcase-group__count {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--sc-surface-soft);
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-text-2);
}

.showcase-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  margin: 2px -6px;
  padding: 8px 8px;
  border-radius: 9px;
  box-sizing: border-box;
  transition: background-color 0.14s cubic-bezier(0.4, 0, 0.2, 1), transform 0.14s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-item--hover {
  background: var(--sc-accent-soft);
  transform: scale(0.99);
}

.showcase-item__main {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  column-gap: 8px;
  flex: 1;
  overflow: hidden;
}

.showcase-item__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--sc-text);
}

.showcase-item__sub {
  font-size: 12px;
  color: var(--sc-text-2);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.showcase-item__tail {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 6px;
  flex-shrink: 0;
}

.showcase-pill {
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 600;
}

.showcase-pill--inline {
  background: rgba(24, 160, 88, 0.14);
  color: #18a058;
}

.showcase-pill--comp {
  background: rgba(32, 128, 240, 0.14);
  color: #2080f0;
}

.showcase-item__arrow {
  font-size: 16px;
  line-height: 1;
  color: var(--sc-text-3);
}

/* Empty Filter State */
.showcase-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 16px 12px;
  padding: 28px 16px;
}

.showcase-empty__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--sc-text);
}

.showcase-empty__desc {
  margin-top: 4px;
  font-size: 12px;
  color: var(--sc-text-2);
}

.showcase-empty__btn {
  margin-top: 12px;
  padding: 7px 16px;
  border-radius: 999px;
  background: var(--sc-accent-soft);
}

.showcase-empty__btn-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-accent);
}

/* Pinned Sub-page Top Navigation Bar */
.showcase-subbar {
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 8px 16px;
  background: var(--sc-surface);
  border-bottom: 1px solid var(--sc-border);
}

.showcase-topbar__left {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 7px;
}

.showcase-topbar__right {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 6px;
}

.showcase-nav-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 4px;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--sc-surface-soft);
  border: 1px solid var(--sc-border);
  transition: transform 0.14s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.14s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-nav-btn--ghost {
  background: var(--sc-surface);
}

.showcase-nav-btn--active {
  background: var(--sc-accent-soft);
  border-color: var(--sc-accent);
  transform: scale(0.96);
}

.showcase-nav-btn__arrow {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: var(--sc-accent);
}

.showcase-nav-btn__text {
  font-size: 12px;
  font-weight: 600;
  color: var(--sc-text);
}

.showcase-badge {
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--sc-surface-soft);
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-text-2);
}

.showcase-badge--inline {
  background: rgba(24, 160, 88, 0.14);
  color: #18a058;
}

.showcase-badge--comp {
  background: rgba(32, 128, 240, 0.14);
  color: #2080f0;
}

.showcase-badge--native {
  background: var(--sc-surface-soft);
  color: var(--sc-text-2);
}

/* Sub-page Code Snippet Card */
.showcase-code-card {
  background: var(--sc-surface-soft);
  border-color: var(--sc-border);
}

.showcase-code-bar {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--sc-border-subtle);
}

.showcase-code-bar__title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--sc-text-2);
}

.showcase-code-bar__copy {
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--sc-accent-soft);
}

.showcase-code-bar__copy-text {
  font-size: 11px;
  font-weight: 600;
  color: var(--sc-accent);
}

/* Sub-page Prev / Next Pager */
.showcase-pager {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  column-gap: 10px;
  margin-top: 4px;
}

.showcase-pager__btn {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  box-sizing: border-box;
  padding: 12px 12px;
  border-radius: 12px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  box-shadow: var(--sc-shadow);
  overflow: hidden;
}

.showcase-pager__btn--next {
  align-items: flex-end;
}

.showcase-pager__btn--disabled {
  opacity: 0.45;
  background: var(--sc-surface-soft);
}

.showcase-pager__hint {
  font-size: 11px;
  font-weight: 500;
  color: var(--sc-text-3);
}

.showcase-pager__name {
  margin-top: 3px;
  max-width: 100%;
  font-size: 13px;
  font-weight: 600;
  color: var(--sc-accent);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.showcase-pager__name--muted {
  color: var(--sc-text-3);
}
</style>
