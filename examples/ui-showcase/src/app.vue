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
  --fmp-ui-radius: 3px;
  --fmp-ui-radius-small: 2px;
  background: #f4f6f9;
  color: rgb(51, 54, 57);
  font-size: 14px;
  line-height: 1.5;
}

.showcase-root-scroll {
  height: 100vh;
}

.demo-page {
  box-sizing: border-box;
  padding: 14px 16px 32px;
}

.demo-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  color: #18a058;
}

.demo-heading {
  display: block;
  margin: 4px 0 14px;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.32;
  color: rgb(24, 27, 32);
}

.demo-copy {
  display: block;
  margin: 6px 0 14px;
  font-size: 13px;
  line-height: 1.55;
  color: rgb(110, 117, 126);
}

.demo-card {
  box-sizing: border-box;
  margin: 0 0 12px;
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid rgb(233, 236, 242);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}

.demo-section-title {
  display: block;
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: rgb(31, 34, 37);
}

.demo-result {
  display: block;
  margin-top: 12px;
  padding: 8px 10px;
  border-radius: 6px;
  background: rgb(246, 248, 250);
  font-size: 12px;
  color: rgb(92, 99, 108);
}

.demo-link {
  display: block;
  padding: 10px 0;
  color: #18a058;
}

.demo-code {
  display: block;
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.65;
  color: rgb(42, 48, 56);
  word-break: break-all;
}

.demo-tile {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 4px 10px;
  border-radius: 4px;
  background: rgba(24, 160, 88, 0.1);
  color: #18a058;
}

/* Showcase Home Hero */
.showcase-hero {
  box-sizing: border-box;
  margin: 0 0 12px;
  padding: 18px 18px 16px;
  border-radius: 14px;
  background: linear-gradient(135deg, #0e6f41 0%, #18a058 58%, #34b36d 100%);
  box-shadow: 0 6px 18px rgba(24, 160, 88, 0.2);
}

.showcase-hero__top {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.showcase-hero__eyebrow {
  color: rgba(255, 255, 255, 0.86);
  font-size: 10px;
  letter-spacing: 0.5px;
}

.showcase-hero__ver {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 11px;
  font-weight: 600;
  color: #ffffff;
}

.showcase-hero__title {
  margin: 6px 0 4px;
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
}

.showcase-hero__desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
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
  font-size: 15px;
  font-weight: 700;
  line-height: 1.25;
  color: #ffffff;
}

.showcase-stat__label {
  margin-top: 2px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
}

/* Search & Category Filter Bar */
.showcase-toolbar {
  box-sizing: border-box;
  margin: 0 0 12px;
  padding: 12px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid rgb(233, 236, 242);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
}

.showcase-search {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  height: 38px;
  padding: 0 10px;
  border-radius: 8px;
  background: rgb(245, 247, 250);
  border: 1px solid rgb(233, 236, 242);
  transition: border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-search--focused {
  background: #ffffff;
  border-color: #18a058;
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.16);
}

.showcase-search__icon {
  margin-right: 6px;
  font-size: 14px;
  color: rgb(140, 147, 157);
}

.showcase-search__input {
  flex: 1;
  height: 36px;
  font-size: 13px;
  color: rgb(31, 34, 37);
}

.showcase-search__placeholder {
  color: rgb(166, 172, 181);
}

.showcase-search__count {
  margin-left: 6px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(24, 160, 88, 0.1);
  font-size: 11px;
  font-weight: 600;
  color: #18a058;
}

.showcase-search__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: 6px;
  border-radius: 999px;
  background: rgb(226, 230, 237);
}

.showcase-search__clear-text {
  font-size: 13px;
  line-height: 1;
  color: rgb(92, 99, 108);
}

.showcase-cats {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 6px;
  row-gap: 6px;
  margin-top: 10px;
}

.showcase-cat {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-shrink: 0;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgb(244, 246, 249);
  border: 1px solid rgb(235, 238, 244);
  transition: background-color 0.18s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-cat--active {
  background: #18a058;
  border-color: #18a058;
}

.showcase-cat--pressed {
  opacity: 0.76;
}

.showcase-cat__label {
  font-size: 12px;
  font-weight: 500;
  color: rgb(72, 78, 86);
}

.showcase-cat__label--active {
  color: #ffffff;
  font-weight: 600;
}

/* Category Section & Component Directory Items */
.showcase-group {
  padding: 12px 14px 6px;
}

.showcase-group__head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgb(241, 243, 247);
}

.showcase-group__title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: rgb(92, 99, 108);
}

.showcase-group__count {
  padding: 1px 7px;
  border-radius: 999px;
  background: rgb(244, 246, 249);
  font-size: 11px;
  font-weight: 600;
  color: rgb(118, 124, 130);
}

.showcase-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 2px -6px;
  padding: 10px 8px;
  border-radius: 8px;
  transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-item--hover {
  background: rgba(24, 160, 88, 0.08);
  transform: scale(0.992);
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
  color: rgb(31, 34, 37);
}

.showcase-item__sub {
  font-size: 12px;
  color: rgb(118, 124, 130);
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
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
}

.showcase-pill--inline {
  background: rgba(24, 160, 88, 0.12);
  color: #0e7a45;
}

.showcase-pill--comp {
  background: rgba(32, 128, 240, 0.12);
  color: #1a66c9;
}

.showcase-item__arrow {
  font-size: 16px;
  line-height: 1;
  color: rgb(180, 186, 196);
}

/* Empty Filter State */
.showcase-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px 16px;
}

.showcase-empty__title {
  font-size: 14px;
  font-weight: 600;
  color: rgb(51, 54, 57);
}

.showcase-empty__desc {
  margin-top: 4px;
  font-size: 12px;
  color: rgb(130, 136, 145);
}

.showcase-empty__btn {
  margin-top: 12px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(24, 160, 88, 0.12);
}

.showcase-empty__btn-text {
  font-size: 12px;
  font-weight: 600;
  color: #18a058;
}

/* Sub-page Top Navigation Bar */
.showcase-topbar {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 12px;
}

.showcase-topbar__left {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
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
  background: #ffffff;
  border: 1px solid rgb(224, 228, 236);
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  transition: transform 0.14s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.14s cubic-bezier(0.4, 0, 0.2, 1);
}

.showcase-nav-btn--ghost {
  background: rgba(255, 255, 255, 0.78);
}

.showcase-nav-btn--active {
  background: rgba(24, 160, 88, 0.1);
  border-color: rgba(24, 160, 88, 0.35);
  transform: scale(0.96);
}

.showcase-nav-btn__arrow {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: #18a058;
}

.showcase-nav-btn__text {
  font-size: 12px;
  font-weight: 600;
  color: rgb(42, 48, 56);
}

.showcase-badge {
  padding: 3px 8px;
  border-radius: 999px;
  background: rgb(235, 239, 245);
  font-size: 11px;
  font-weight: 600;
  color: rgb(92, 99, 108);
}

.showcase-badge--inline {
  background: rgba(24, 160, 88, 0.12);
  color: #0e7a45;
}

.showcase-badge--comp {
  background: rgba(32, 128, 240, 0.12);
  color: #1a66c9;
}

.showcase-badge--native {
  background: rgba(15, 23, 42, 0.06);
  color: rgb(72, 78, 86);
}

/* Sub-page Code Snippet Card */
.showcase-code-card {
  background: rgb(250, 251, 253);
  border-color: rgb(228, 233, 240);
}

.showcase-code-bar {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgb(235, 239, 245);
}

.showcase-code-bar__title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: rgb(118, 124, 130);
}

.showcase-code-bar__copy {
  padding: 3px 9px;
  border-radius: 6px;
  background: rgba(24, 160, 88, 0.1);
}

.showcase-code-bar__copy-text {
  font-size: 11px;
  font-weight: 600;
  color: #18a058;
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
  padding: 11px 12px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid rgb(233, 236, 242);
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.03);
  overflow: hidden;
}

.showcase-pager__btn--next {
  align-items: flex-end;
}

.showcase-pager__btn--disabled {
  opacity: 0.45;
  background: rgb(247, 249, 251);
}

.showcase-pager__hint {
  font-size: 11px;
  font-weight: 500;
  color: rgb(130, 136, 145);
}

.showcase-pager__name {
  margin-top: 3px;
  max-width: 100%;
  font-size: 13px;
  font-weight: 600;
  color: #18a058;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.showcase-pager__name--muted {
  color: rgb(156, 163, 175);
}
</style>
