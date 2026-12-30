<template fmp-mode="native">
  <view class="fmp-ui-breadcrumb" role="navigation">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import type { BreadcrumbContext, BreadcrumbProps } from './types'

defineOptions({ name: 'NBreadcrumb' })

const props = withDefaults(defineProps<BreadcrumbProps>(), {
  separator: '/'
})

provide<BreadcrumbContext>('fmp-ui-breadcrumb', {
  separator: toRef(props, 'separator', '/')
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-breadcrumb {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
}
</style>
