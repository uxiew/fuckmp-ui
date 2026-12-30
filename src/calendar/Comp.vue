<template fmp-mode="native">
  <view class="fmp-ui-calendar">
    <view class="fmp-ui-calendar__header">
      <text class="fmp-ui-calendar__title">{{ panelTitle }}</text>
      <view class="fmp-ui-calendar__nav">
        <slot name="header" />
        <view
          class="fmp-ui-calendar__btn"
          hover-class="fmp-ui-calendar__btn--pressed"
          :hover-stay-time="100"
          @tap="shiftMonth(-1)"
        >
          <text class="fmp-ui-calendar__btn-text">‹</text>
        </view>
        <view
          v-if="props.showTodayButton"
          class="fmp-ui-calendar__btn fmp-ui-calendar__btn--today"
          hover-class="fmp-ui-calendar__btn--pressed"
          :hover-stay-time="100"
          @tap="jumpToToday"
        >
          <text class="fmp-ui-calendar__btn-today-text">{{ props.todayText }}</text>
        </view>
        <view
          class="fmp-ui-calendar__btn"
          hover-class="fmp-ui-calendar__btn--pressed"
          :hover-stay-time="100"
          @tap="shiftMonth(1)"
        >
          <text class="fmp-ui-calendar__btn-text">›</text>
        </view>
      </view>
    </view>

    <view class="fmp-ui-calendar__weekdays">
      <view v-for="wd in weekdayLabels" :key="wd" class="fmp-ui-calendar__weekday">
        <text class="fmp-ui-calendar__weekday-text">{{ wd }}</text>
      </view>
    </view>

    <view class="fmp-ui-calendar__grid">
      <view
        v-for="cell in calendarCells"
        :key="cell.date"
        class="fmp-ui-calendar__cell"
        :class="{
          'fmp-ui-calendar__cell--outside': !cell.inCurrentMonth,
          'fmp-ui-calendar__cell--today': cell.isToday,
          'fmp-ui-calendar__cell--selected': cell.isSelected,
          'fmp-ui-calendar__cell--disabled': cell.disabled
        }"
        :hover-class="cell.disabled || props.readonly ? 'none' : 'fmp-ui-calendar__cell--pressed'"
        :hover-stay-time="100"
        @tap="selectDate(cell.date, cell.disabled, cell.year, cell.month)"
      >
        <view class="fmp-ui-calendar__day-pill">
          <text class="fmp-ui-calendar__day-num">{{ cell.day }}</text>
        </view>
        <view v-if="cell.isToday" class="fmp-ui-calendar__today-dot" />
      </view>
    </view>

    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { CalendarPanelInfo, CalendarProps } from './types'

defineOptions({ name: 'NCalendar' })

const props = withDefaults(defineProps<CalendarProps>(), {
  minDate: '',
  maxDate: '',
  readonly: false,
  showTodayButton: true,
  firstDayOfWeek: 1,
  todayText: '今天'
})

const value = defineModel<string>('value', { default: '' })
const emit = defineEmits<{
  change: [date: string]
  panelChange: [info: CalendarPanelInfo]
}>()

const viewYear = ref(2026)
const viewMonth = ref(12)
const todayYmd = ref('')

function getLocalToday(): { year: number; month: number; day: number; ymd: string } {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const mStr = month < 10 ? `0${month}` : `${month}`
  const dStr = day < 10 ? `0${day}` : `${day}`
  return { year, month, day, ymd: `${year}-${mStr}-${dStr}` }
}

function parseYmd(raw: string): { year: number; month: number; day: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((raw || '').trim())
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (month < 1 || month > 12 || day < 1) return null
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  const maxDay =
    month === 2
      ? isLeap
        ? 29
        : 28
      : month === 4 || month === 6 || month === 9 || month === 11
        ? 30
        : 31
  if (day > maxDay) return null
  return { year, month, day }
}

onMounted(() => {
  const today = getLocalToday()
  todayYmd.value = today.ymd
  const parsed = parseYmd(value.value)
  if (parsed) {
    viewYear.value = parsed.year
    viewMonth.value = parsed.month
  } else {
    viewYear.value = today.year
    viewMonth.value = today.month
  }
})

watch(
  () => value.value,
  next => {
    const parsed = parseYmd(next)
    if (parsed && (parsed.year !== viewYear.value || parsed.month !== viewMonth.value)) {
      viewYear.value = parsed.year
      viewMonth.value = parsed.month
    }
  },
  { immediate: true }
)

const panelTitle = computed(() => {
  const m = viewMonth.value
  const mText = m < 10 ? `0${m}` : `${m}`
  return `${viewYear.value} 年 ${mText} 月`
})

const weekdayLabels = computed(() =>
  props.firstDayOfWeek === 0
    ? ['日', '一', '二', '三', '四', '五', '六']
    : ['一', '二', '三', '四', '五', '六', '日']
)

interface CalendarCell {
  date: string
  year: number
  month: number
  day: number
  inCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
  disabled: boolean
}

const calendarCells = computed<CalendarCell[]>(() => {
  const year = viewYear.value
  const month = viewMonth.value
  const currentToday = todayYmd.value
  const selectedVal = value.value
  const minVal = props.minDate || ''
  const maxVal = props.maxDate || ''

  const monthOffsets = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]
  const adjY = month < 3 ? year - 1 : year
  const firstDow =
    (adjY +
      Math.floor(adjY / 4) -
      Math.floor(adjY / 100) +
      Math.floor(adjY / 400) +
      monthOffsets[month - 1]! +
      1) %
    7
  const startOffset = props.firstDayOfWeek === 0 ? firstDow : (firstDow + 6) % 7

  const prevYear = month === 1 ? year - 1 : year
  const prevMonth = month === 1 ? 12 : month - 1
  const nextYear = month === 12 ? year + 1 : year
  const nextMonth = month === 12 ? 1 : month + 1

  const prevLeap = (prevYear % 4 === 0 && prevYear % 100 !== 0) || prevYear % 400 === 0
  const prevTotal =
    prevMonth === 2
      ? prevLeap
        ? 29
        : 28
      : prevMonth === 4 || prevMonth === 6 || prevMonth === 9 || prevMonth === 11
        ? 30
        : 31

  const curLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  const curTotal =
    month === 2
      ? curLeap
        ? 29
        : 28
      : month === 4 || month === 6 || month === 9 || month === 11
        ? 30
        : 31

  const cells: CalendarCell[] = []
  for (let i = 0; i < 42; i++) {
    let cYear = year
    let cMonth = month
    let cDay = 1
    let inCurrent = true

    if (i < startOffset) {
      cYear = prevYear
      cMonth = prevMonth
      cDay = prevTotal - startOffset + i + 1
      inCurrent = false
    } else if (i >= startOffset + curTotal) {
      cYear = nextYear
      cMonth = nextMonth
      cDay = i - startOffset - curTotal + 1
      inCurrent = false
    } else {
      cDay = i - startOffset + 1
    }

    const mText = cMonth < 10 ? `0${cMonth}` : `${cMonth}`
    const dText = cDay < 10 ? `0${cDay}` : `${cDay}`
    const dateStr = `${cYear}-${mText}-${dText}`
    const beforeMin = minVal !== '' && dateStr < minVal
    const afterMax = maxVal !== '' && dateStr > maxVal

    cells.push({
      date: dateStr,
      year: cYear,
      month: cMonth,
      day: cDay,
      inCurrentMonth: inCurrent,
      isToday: currentToday !== '' && dateStr === currentToday,
      isSelected: selectedVal === dateStr,
      disabled: beforeMin || afterMax
    })
  }
  return cells
})

function shiftMonth(delta: number) {
  let nextM = viewMonth.value + delta
  let nextY = viewYear.value
  while (nextM < 1) {
    nextM += 12
    nextY -= 1
  }
  while (nextM > 12) {
    nextM -= 12
    nextY += 1
  }
  viewYear.value = nextY
  viewMonth.value = nextM
  emit('panelChange', { year: nextY, month: nextM })
}

function jumpToToday() {
  const today = getLocalToday()
  todayYmd.value = today.ymd
  const changedPanel = viewYear.value !== today.year || viewMonth.value !== today.month
  viewYear.value = today.year
  viewMonth.value = today.month
  if (changedPanel) {
    emit('panelChange', { year: today.year, month: today.month })
  }
  if (!props.readonly) {
    const beforeMin = Boolean(props.minDate && today.ymd < props.minDate)
    const afterMax = Boolean(props.maxDate && today.ymd > props.maxDate)
    if (!beforeMin && !afterMax && value.value !== today.ymd) {
      value.value = today.ymd
      emit('change', today.ymd)
    }
  }
}

function selectDate(dateStr: string, isDisabled: boolean, cellYear: number, cellMonth: number) {
  if (props.readonly || isDisabled) return
  if (cellYear !== viewYear.value || cellMonth !== viewMonth.value) {
    viewYear.value = cellYear
    viewMonth.value = cellMonth
    emit('panelChange', { year: cellYear, month: cellMonth })
  }
  if (value.value !== dateStr) {
    value.value = dateStr
    emit('change', dateStr)
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-calendar {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  padding: 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 8px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-calendar__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.fmp-ui-calendar__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-weight: 600;
}
.fmp-ui-calendar__nav {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
}
.fmp-ui-calendar__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 4px;
  background: var(--fmp-ui-surface, #ffffff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition:
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-calendar__btn--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-calendar__btn-text {
  font-size: 16px;
  line-height: 1;
}
.fmp-ui-calendar__btn-today-text {
  font-size: 12px;
  line-height: 1;
}
.fmp-ui-calendar__weekdays {
  display: flex;
  flex-direction: row;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-calendar__weekday {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14.2857%;
  height: 28px;
}
.fmp-ui-calendar__weekday-text {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
  font-size: 12px;
}
.fmp-ui-calendar__grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  padding-top: 6px;
}
.fmp-ui-calendar__cell {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 14.2857%;
  height: 42px;
  border-radius: 6px;
  transition: background-color 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-calendar__cell--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-calendar__day-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 15px;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-calendar__day-num {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.fmp-ui-calendar__cell--outside .fmp-ui-calendar__day-num {
  color: rgb(194, 198, 206);
}
.fmp-ui-calendar__cell--today .fmp-ui-calendar__day-num {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-calendar__cell--selected .fmp-ui-calendar__day-pill {
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-calendar__cell--selected .fmp-ui-calendar__day-num {
  color: #ffffff;
  font-weight: 600;
}
.fmp-ui-calendar__cell--disabled {
  opacity: 0.35;
}
.fmp-ui-calendar__today-dot {
  position: absolute;
  bottom: 3px;
  width: 4px;
  height: 4px;
  border-radius: 2px;
  background: var(--fmp-ui-primary-color, #18a058);
}
</style>
