<template fmp-mode="native">
  <view class="fmp-ui-statistic">
    <view class="fmp-ui-statistic__label">
      <text v-if="props.label" class="fmp-ui-statistic__label-text">{{ props.label }}</text>
      <slot name="label" />
    </view>
    <view
      class="fmp-ui-statistic__value-row"
      :class="{ 'fmp-ui-statistic__value-row--tabular': props.tabularNums }"
    >
      <view class="fmp-ui-statistic__prefix">
        <text v-if="props.prefix" class="fmp-ui-statistic__affix-text">{{ props.prefix }}</text>
        <slot name="prefix" />
      </view>
      <view class="fmp-ui-statistic__content">
        <text v-if="hasValue" class="fmp-ui-statistic__number">{{ props.value }}</text>
        <slot />
      </view>
      <view class="fmp-ui-statistic__suffix">
        <text v-if="props.suffix" class="fmp-ui-statistic__suffix-text">{{ props.suffix }}</text>
        <slot name="suffix" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { StatisticProps } from './types'

defineOptions({ name: 'NStatistic' })

const props = withDefaults(defineProps<StatisticProps>(), {
  label: '',
  value: '',
  prefix: '',
  suffix: '',
  tabularNums: true
})

const hasValue = computed(() => props.value !== '' && props.value !== undefined)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-statistic {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
.fmp-ui-statistic__label {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
}
.fmp-ui-statistic__label-text {
  color: var(--fmp-ui-text-muted, rgb(118, 124, 130));
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
}
.fmp-ui-statistic__value-row {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-statistic__value-row--tabular {
  font-variant-numeric: tabular-nums;
}
.fmp-ui-statistic__prefix {
  display: flex;
  align-items: baseline;
  margin-right: 4px;
}
.fmp-ui-statistic__affix-text {
  font-size: 18px;
  font-weight: 500;
}
.fmp-ui-statistic__content {
  display: flex;
  align-items: baseline;
  font-size: 24px;
  font-weight: 500;
  line-height: 1.25;
}
.fmp-ui-statistic__number {
  font-size: 24px;
  font-weight: 500;
  line-height: 1.25;
}
.fmp-ui-statistic__suffix {
  display: flex;
  align-items: baseline;
  margin-left: 4px;
}
.fmp-ui-statistic__suffix-text {
  color: var(--fmp-ui-text-muted, rgb(118, 124, 130));
  font-size: 14px;
  font-weight: 400;
}
</style>
