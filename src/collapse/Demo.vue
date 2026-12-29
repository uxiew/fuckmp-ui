<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示</text>
    <text class="demo-heading">Collapse 折叠面板</text>
    <view class="demo-card">
      <text class="demo-section-title">多面板展开与双向绑定</text>
      <NCollapse v-model:expanded-names="expanded" data-demo-source>
        <NCollapseItem title="编译期静态映射" name="compile">
          <text>Vue 3 单文件组件直接编译为微信原生 WXML、WXSS 与 Component 构造调用。</text>
        </NCollapseItem>
        <NCollapseItem title="Skyline 双引擎支持" name="skyline">
          <text>避免非均匀边框圆环与通配选择器，兼顾 WebView 与 glass-easel 渲染一致性。</text>
        </NCollapseItem>
      </NCollapse>
      <text class="demo-result">已展开：{{ summary }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">手风琴单开模式</text>
      <NCollapse v-model:expanded-names="accordionNames" accordion>
        <NCollapseItem title="第一阶段" name="w1"><text>夯实表单与反馈高频组件。</text></NCollapseItem>
        <NCollapseItem title="第二阶段" name="w2"><text>补齐异步表单规则校验体系。</text></NCollapseItem>
      </NCollapse>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NCollapse from 'fuckmp-ui/collapse'
import NCollapseItem from 'fuckmp-ui/collapse-item'

const expanded = ref<string[]>(['compile'])
const accordionNames = ref<string[]>(['w1'])
const summary = computed(() => (expanded.value.length ? expanded.value.join('、') : '无'))
</script>
