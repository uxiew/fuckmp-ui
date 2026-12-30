<template>
  <view class="showcase-shell" :class="{ 'showcase-shell--dark': _fmpDark }">
    <view class="showcase-subbar">
      <view class="showcase-topbar__left">
        <view class="showcase-nav-btn" hover-class="showcase-nav-btn--active" :hover-stay-time="90" @tap="_fmpShowcaseBack">
          <text class="showcase-nav-btn__arrow">‹</text>
          <text class="showcase-nav-btn__text">返回</text>
        </view>
        <navigator class="showcase-nav-btn showcase-nav-btn--ghost" hover-class="showcase-nav-btn--active" :hover-stay-time="90" url="/pages/index/index" open-type="reLaunch">
          <text class="showcase-nav-btn__text">目录</text>
        </navigator>
      </view>
      <view class="showcase-topbar__right">
        <view class="showcase-nav-btn showcase-nav-btn--ghost" hover-class="showcase-nav-btn--active" :hover-stay-time="80" @tap="_fmpToggleDark">
          <text class="showcase-nav-btn__text">{{ _fmpDark ? '浅色' : '暗黑' }}</text>
        </view>
        <text class="showcase-badge showcase-badge--inline">WXS 视图层</text>
      </view>
    </view>
    <scroll-view class="showcase-scroll" scroll-y type="list" :show-scrollbar="false" enhanced>
      <view class="demo-page">
        <text class="demo-eyebrow">编译器示例</text>
        <text class="demo-heading">WXS 视图层交互</text>
        <view class="demo-card">
          <text class="demo-section-title">金额格式化和两层内联</text>
          <text>页面：{{ fmt.amount(cents) }}</text>
          <WxsSummary :cents="cents" />
          <text class="demo-copy">点按或拖动明细区域；也可以修改金额查看 change:prop 回报。</text>
          <button @tap="addYuan">金额加 ¥1</button>
          <text class="demo-result">点按：{{ tapStatus }}</text>
          <text class="demo-result">金额变化：{{ changeStatus }}</text>
        </view>
        <view class="showcase-pager">
          <navigator class="showcase-pager__btn" hover-class="showcase-item--hover" :hover-stay-time="90" url="/pages/watermark" open-type="redirectTo">
            <text class="showcase-pager__hint">‹ 上一组件</text>
            <text class="showcase-pager__name">Watermark 水印</text>
          </navigator>
          <navigator class="showcase-pager__btn showcase-pager__btn--next" hover-class="showcase-item--hover" :hover-stay-time="90" url="/pages/index/index" open-type="reLaunch">
            <text class="showcase-pager__hint">返回首页 ›</text>
            <text class="showcase-pager__name">全部组件目录</text>
          </navigator>
        </view>
      </view>
      <view class="showcase-safe-bottom" />
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import WxsSummary from '../../components/wxs/Summary.vue'
import fmt from '../../components/wxs/format.wxs'

const cents = ref(1234)
const tapStatus = ref('未点按')
const changeStatus = ref('等待修改')
const _fmpDark = ref(false)

function _fmpSyncNavColor(dark: boolean) {
  const g = globalThis as unknown as {
    wx?: {
      setNavigationBarColor?: (opts: { frontColor: string; backgroundColor: string }) => void
      setStorageSync?: (k: string, v: string) => void
    }
  }
  g.wx?.setNavigationBarColor?.({ frontColor: dark ? '#ffffff' : '#000000', backgroundColor: dark ? '#18181c' : '#ffffff' })
  g.wx?.setStorageSync?.('fmp_showcase_theme', dark ? 'dark' : 'light')
}

onMounted(() => {
  const g = globalThis as unknown as { wx?: { getStorageSync?: (k: string) => string } }
  if (g.wx?.getStorageSync?.('fmp_showcase_theme') === 'dark') {
    _fmpDark.value = true
    _fmpSyncNavColor(true)
  }
})

function _fmpToggleDark() {
  _fmpDark.value = !_fmpDark.value
  _fmpSyncNavColor(_fmpDark.value)
}

function addYuan() {
  cents.value += 100
}

function onWxsTap() {
  tapStatus.value = 'WXS 已通知页面'
}

function onWxsChange(change: string) {
  changeStatus.value = change
}

function _fmpShowcaseBack() {
  const g = globalThis as unknown as {
    getCurrentPages?: () => unknown[]
    wx?: {
      navigateBack?: (opts: { delta: number }) => void
      reLaunch?: (opts: { url: string }) => void
    }
  }
  const depth = typeof g.getCurrentPages === 'function' ? g.getCurrentPages().length : 0
  if (depth > 1 && g.wx?.navigateBack) {
    g.wx.navigateBack({ delta: 1 })
  } else if (g.wx?.reLaunch) {
    g.wx.reLaunch({ url: '/pages/index/index' })
  }
}
</script>
