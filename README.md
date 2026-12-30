<p align="center">
  <img src="./docs/public/logo.svg" width="88" height="88" alt="FuckMP UI Logo" />
</p>

<h1 align="center">FuckMP UI</h1>

<p align="center">
  <strong>对标 Naive UI 视觉与动效的微信小程序原生组件库</strong><br/>
  129 个 Vue 3.5+ 原生 SFC 组件 · 24 个零实例内联容器 · 5 个静态 Composable · WebView + Skyline 双引擎。
</p>

<p align="center">
  <a href="https://uxiew.github.io/fuckmp-ui/">在线文档</a> ·
  <a href="https://uxiew.github.io/fuckmp-ui/llms.txt">llms.txt</a> ·
  <a href="https://uxiew.github.io/fuckmp/">FuckMP 编译器</a> ·
  <a href="./docs/components.md">129 组件索引</a>
</p>

---

## 核心特性

- **按子路径按需直引**：每个组件独立导出（`fuckmp-ui/<name>`、`fuckmp-ui/<name>/types`、`fuckmp-ui/<name>/composable`），零冗余打包。
- **Naive UI 视觉与移动端适配**：复刻 Naive UI Emerald 色系、暗黑主题（`NConfigProvider`）与缓动曲线，并针对小程序触控与底部弹层做移动端优化。
- **零实例内联 + 静态组合式**：布局与排版容器支持 `fmp-mode="inline"` 零实例展开；`useMessage` / `useDialog` / `useNotification` / `useLoadingBar` / `useModal` 编译期内联，零运行时 Provider 开销。
- **AI 友好文档语料**：仓库自动同步 `llms.txt`、`llms-full.txt` 与内置 Agent Skill（`skills/fuckmp-ui`）。

## 快速开始

```bash
pnpm add fuckmp-ui
pnpm add -D fuckmp
```

```vue
<template>
  <NConfigProvider :theme="theme">
    <NSpace vertical :size="12">
      <NButton type="primary" @click="notify">提交订单</NButton>
      <NMessage v-model:show="messageShow" :type="messageType" :content="messageContent" />
    </NSpace>
  </NConfigProvider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NConfigProvider from 'fuckmp-ui/config-provider'
import NMessage from 'fuckmp-ui/message'
import { useMessage } from 'fuckmp-ui/message/composable'
import NSpace from 'fuckmp-ui/space'

const theme = ref<'light' | 'dark'>('light')
const { show: messageShow, type: messageType, content: messageContent, success } = useMessage()

function notify() {
  success('已提交')
}
</script>
```

## 文档与演示

| 主题 | 链接 |
| :--- | :--- |
| 在线文档（GitHub Pages） | [https://uxiew.github.io/fuckmp-ui/](https://uxiew.github.io/fuckmp-ui/) |
| 全部 129 个组件索引 | [docs/components.md](docs/components.md) |
| Naive UI 视觉、主题与动效规范 | [docs/naive-ui-parity-and-motion.md](docs/naive-ui-parity-and-motion.md) |
| 小程序组件编写约束 | [docs/authoring.md](docs/authoring.md) |
| 演示小程序源码 | [examples/ui-showcase](examples/ui-showcase) |
| LLM 语料索引 | [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) |

## License

[MIT](./LICENSE) © uxiew
