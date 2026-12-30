<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联双引擎</text>
    <text class="demo-heading">Grid 栅格</text>
    <view class="demo-card">
      <text class="demo-section-title">多列弹性换行与行列间距</text>
      <NGrid :cols="24" :x-gap="8" :y-gap="8" data-demo-source>
        <view style="box-sizing: border-box; width: 50%; padding: 0 4px;">
          <text class="demo-tile" style="display: block; text-align: center;">12 / 24</text>
        </view>
        <view style="box-sizing: border-box; width: 50%; padding: 0 4px;">
          <text class="demo-tile" style="display: block; text-align: center;">12 / 24</text>
        </view>
        <view style="box-sizing: border-box; width: 33.3333%; padding: 0 4px;">
          <text class="demo-tile" style="display: block; text-align: center;">8 / 24</text>
        </view>
        <view style="box-sizing: border-box; width: 66.6667%; padding: 0 4px;">
          <text class="demo-tile" style="display: block; text-align: center;">16 / 24</text>
        </view>
      </NGrid>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NGrid from 'fuckmp-ui/grid'
</script>
