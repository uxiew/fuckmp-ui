<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 头像标题描述正文结构化编排</text>
    <text class="demo-heading">Thing 东西</text>
    <view class="demo-card">
      <NThing
        title="编译器性能周报"
        title-extra="置顶"
        description="渲染引擎团队 · 2026-12-29"
        content="同拍 setData 折叠与静态样式内联已上线，复杂表单首屏序列化体积降低 42%。"
        footer="评论 12 · 赞同 68"
        content-indented
        data-demo-source
      >
        <template #avatar>
          <NAvatar round color="#18a058">编</NAvatar>
        </template>
      </NThing>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NAvatar from 'fuckmp-ui/avatar'
import NThing from 'fuckmp-ui/thing'
</script>
