<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-qr-code" :style="boxStyle">
    <image v-if="svgUri" class="fmp-ui-qr-code__img" :src="svgUri" mode="scaleToFill" />
    <view v-if="props.iconSrc" class="fmp-ui-qr-code__logo-wrap" :style="logoWrapStyle">
      <image class="fmp-ui-qr-code__logo" :src="props.iconSrc" mode="aspectFit" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { QrCodeProps, QrErrorCorrectionLevel } from './types'

defineOptions({ name: 'NQrCode' })

const props = withDefaults(defineProps<QrCodeProps>(), {
  value: '',
  size: 132,
  color: '#111827',
  backgroundColor: '#ffffff',
  padding: 10,
  errorCorrectionLevel: 'M',
  iconSrc: '',
  iconSize: 30,
  iconBackgroundColor: '#ffffff',
  iconBorderRadius: 6
})

const svgUri = ref('')

const boxStyle = computed(() => {
  const s = Math.max(64, Math.floor(props.size || 132))
  const p = Math.max(0, Math.floor(props.padding ?? 10))
  const bg = props.backgroundColor || '#ffffff'
  return `width: ${s}px; height: ${s}px; padding: ${p}px; background: ${bg};`
})

const logoWrapStyle = computed(() => {
  const ls = Math.max(16, Math.floor(props.iconSize || 30))
  const r = Math.max(0, Math.floor(props.iconBorderRadius ?? 6))
  const bg = props.iconBackgroundColor || '#ffffff'
  const half = -(ls / 2)
  return `width: ${ls}px; height: ${ls}px; margin-top: ${half}px; margin-left: ${half}px; border-radius: ${r}px; background: ${bg};`
})

// ISO/IEC 18004 Version 1..6 [g1Blocks, g1Data, g2Blocks, g2Data, ecPerBlock]
const VERSION_SPECS: Record<QrErrorCorrectionLevel, Array<[number, number, number, number, number]>> = {
  L: [
    [1, 19, 0, 0, 7],
    [1, 34, 0, 0, 10],
    [1, 55, 0, 0, 15],
    [1, 80, 0, 0, 20],
    [1, 108, 0, 0, 26],
    [2, 68, 0, 0, 18]
  ],
  M: [
    [1, 16, 0, 0, 10],
    [1, 28, 0, 0, 16],
    [1, 44, 0, 0, 26],
    [2, 32, 0, 0, 18],
    [2, 43, 0, 0, 24],
    [4, 27, 0, 0, 16]
  ],
  Q: [
    [1, 13, 0, 0, 13],
    [1, 22, 0, 0, 22],
    [2, 17, 0, 0, 18],
    [2, 24, 0, 0, 26],
    [2, 15, 2, 16, 18],
    [4, 19, 0, 0, 24]
  ],
  H: [
    [1, 9, 0, 0, 17],
    [1, 16, 0, 0, 28],
    [2, 13, 0, 0, 22],
    [4, 9, 0, 0, 16],
    [2, 11, 2, 12, 22],
    [4, 15, 0, 0, 28]
  ]
}

const ALIGN_CENTERS: number[][] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]]

function toUtf8Bytes(input: string): number[] {
  const encoded = encodeURIComponent(input)
  const out: number[] = []
  for (let i = 0; i < encoded.length; i += 1) {
    if (encoded.charAt(i) === '%') {
      out.push(parseInt(encoded.slice(i + 1, i + 3), 16))
      i += 2
    } else {
      out.push(encoded.charCodeAt(i))
    }
  }
  return out
}

function gfMul(a: number, b: number): number {
  let res = 0
  let x = a
  let y = b
  while (y > 0) {
    if ((y & 1) !== 0) res ^= x
    y >>= 1
    x <<= 1
    if ((x & 0x100) !== 0) x ^= 0x11d
  }
  return res
}

function rsRemainder(data: number[], degree: number): number[] {
  let gen = [1]
  let root = 1
  for (let i = 0; i < degree; i += 1) {
    const nextGen = new Array<number>(gen.length + 1).fill(0)
    for (let j = 0; j < gen.length; j += 1) {
      const gVal = gen[j] ?? 0
      nextGen[j] = (nextGen[j] ?? 0) ^ gVal
      nextGen[j + 1] = (nextGen[j + 1] ?? 0) ^ gfMul(gVal, root)
    }
    gen = nextGen
    root = gfMul(root, 2)
  }
  const rem = new Array<number>(degree).fill(0)
  for (let i = 0; i < data.length; i += 1) {
    const factor = (data[i] ?? 0) ^ (rem[0] ?? 0)
    rem.shift()
    rem.push(0)
    for (let j = 0; j < degree; j += 1) {
      rem[j] = (rem[j] ?? 0) ^ gfMul(gen[j + 1] ?? 0, factor)
    }
  }
  return rem
}

function buildQrSvg(text: string, reqLevel: QrErrorCorrectionLevel, fgColor: string): string {
  const bytes = toUtf8Bytes(text || ' ')
  let level: QrErrorCorrectionLevel = reqLevel
  let verIdx = -1
  const levelOrder: QrErrorCorrectionLevel[] = [reqLevel, 'M', 'L']
  for (let l = 0; l < levelOrder.length && verIdx < 0; l += 1) {
    const candLevel = levelOrder[l] ?? 'L'
    const specs = VERSION_SPECS[candLevel]
    for (let v = 0; v < specs.length; v += 1) {
      const sp = specs[v]
      if (!sp) continue
      const cap = sp[0] * sp[1] + sp[2] * sp[3]
      if (bytes.length + 2 <= cap) {
        level = candLevel
        verIdx = v
        break
      }
    }
  }
  const finalVerIdx = verIdx >= 0 ? verIdx : 5
  const finalLevel: QrErrorCorrectionLevel = verIdx >= 0 ? level : 'L'
  const spec = VERSION_SPECS[finalLevel][finalVerIdx] ?? [2, 68, 0, 0, 18]
  const [g1Blocks, g1Data, g2Blocks, g2Data, ecLen] = spec
  const totalData = g1Blocks * g1Data + g2Blocks * g2Data
  const payload = bytes.slice(0, totalData - 2)

  const bits: number[] = []
  function pushBits(val: number, len: number) {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1)
  }
  pushBits(0b0100, 4)
  pushBits(payload.length, 8)
  for (let i = 0; i < payload.length; i += 1) pushBits(payload[i] ?? 0, 8)
  const maxBits = totalData * 8
  for (let i = 0; i < 4 && bits.length < maxBits; i += 1) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCw: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0
    for (let j = 0; j < 8; j += 1) b = (b << 1) | (bits[i + j] ?? 0)
    dataCw.push(b)
  }
  let padToggle = true
  while (dataCw.length < totalData) {
    dataCw.push(padToggle ? 0xec : 0x11)
    padToggle = !padToggle
  }

  const dataBlocks: number[][] = []
  const ecBlocks: number[][] = []
  let offset = 0
  for (let b = 0; b < g1Blocks; b += 1) {
    const blk = dataCw.slice(offset, offset + g1Data)
    offset += g1Data
    dataBlocks.push(blk)
    ecBlocks.push(rsRemainder(blk, ecLen))
  }
  for (let b = 0; b < g2Blocks; b += 1) {
    const blk = dataCw.slice(offset, offset + g2Data)
    offset += g2Data
    dataBlocks.push(blk)
    ecBlocks.push(rsRemainder(blk, ecLen))
  }

  const finalCw: number[] = []
  const maxDataLen = Math.max(g1Data, g2Data)
  for (let i = 0; i < maxDataLen; i += 1) {
    for (let b = 0; b < dataBlocks.length; b += 1) {
      const blk = dataBlocks[b] ?? []
      if (i < blk.length) finalCw.push(blk[i] ?? 0)
    }
  }
  for (let i = 0; i < ecLen; i += 1) {
    for (let b = 0; b < ecBlocks.length; b += 1) {
      finalCw.push((ecBlocks[b] ?? [])[i] ?? 0)
    }
  }

  const size = 21 + finalVerIdx * 4
  const modules: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const isFunc: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))

  function setFunc(r: number, c: number, dark: boolean) {
    if (r < 0 || r >= size || c < 0 || c >= size) return
    const rowM = modules[r]
    const rowF = isFunc[r]
    if (rowM && rowF) {
      rowM[c] = dark
      rowF[c] = true
    }
  }

  function placeFinder(topR: number, leftC: number) {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const onRing = dr === 0 || dr === 6 || dc === 0 || dc === 6
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
        setFunc(topR + dr, leftC + dc, inOuter && (onRing || inCore))
      }
    }
  }

  placeFinder(0, 0)
  placeFinder(0, size - 7)
  placeFinder(size - 7, 0)

  for (let i = 8; i < size - 8; i += 1) {
    setFunc(6, i, i % 2 === 0)
    setFunc(i, 6, i % 2 === 0)
  }

  const centers = ALIGN_CENTERS[finalVerIdx] ?? []
  for (let i = 0; i < centers.length; i += 1) {
    for (let j = 0; j < centers.length; j += 1) {
      if ((i === 0 && j === 0) || (i === 0 && j === centers.length - 1) || (i === centers.length - 1 && j === 0)) {
        continue
      }
      const cr = centers[i] ?? 0
      const cc = centers[j] ?? 0
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc))
          setFunc(cr + dr, cc + dc, dist !== 1)
        }
      }
    }
  }

  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      setFunc(8, i, false)
      setFunc(i, 8, false)
    }
  }
  for (let i = 0; i < 8; i += 1) {
    setFunc(8, size - 1 - i, false)
  }
  for (let i = 0; i < 7; i += 1) {
    setFunc(size - 1 - i, 8, false)
  }
  setFunc(size - 8, 8, true)

  let bitPtr = 0
  const totalStreamBits = finalCw.length * 8
  let upward = true
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert += 1) {
      const r = upward ? size - 1 - vert : vert
      for (let side = 0; side < 2; side += 1) {
        const c = right - side
        if ((isFunc[r] ?? [])[c]) continue
        let dark = false
        if (bitPtr < totalStreamBits) {
          const byteVal = finalCw[bitPtr >> 3] ?? 0
          dark = ((byteVal >> (7 - (bitPtr & 7))) & 1) === 1
          bitPtr += 1
        }
        if ((r + c) % 2 === 0) dark = !dark
        const rowM = modules[r]
        if (rowM) rowM[c] = dark
      }
    }
    upward = !upward
  }

  const ecIndicator = finalLevel === 'L' ? 1 : finalLevel === 'M' ? 0 : finalLevel === 'Q' ? 3 : 2
  const fmtData = (ecIndicator << 3) | 0
  let rem = fmtData << 10
  for (let i = 14; i >= 10; i -= 1) {
    if (((rem >> i) & 1) !== 0) rem ^= 0x537 << (i - 10)
  }
  const fmtBits = ((fmtData << 10) | rem) ^ 0x5412

  const tlCols = [0, 1, 2, 3, 4, 5, 7, 8]
  for (let idx = 0; idx < 8; idx += 1) {
    const bit = ((fmtBits >> (14 - idx)) & 1) === 1
    setFunc(8, tlCols[idx] ?? 0, bit)
  }
  const tlRows = [7, 5, 4, 3, 2, 1, 0]
  for (let idx = 0; idx < 7; idx += 1) {
    const bit = ((fmtBits >> (6 - idx)) & 1) === 1
    setFunc(tlRows[idx] ?? 0, 8, bit)
  }
  for (let idx = 0; idx < 7; idx += 1) {
    const bit = ((fmtBits >> (14 - idx)) & 1) === 1
    setFunc(size - 1 - idx, 8, bit)
  }
  for (let idx = 0; idx < 8; idx += 1) {
    const bit = ((fmtBits >> (7 - idx)) & 1) === 1
    setFunc(8, size - 8 + idx, bit)
  }

  let pathD = ''
  for (let r = 0; r < size; r += 1) {
    const row = modules[r] ?? []
    let c = 0
    while (c < size) {
      if (!row[c]) {
        c += 1
        continue
      }
      let run = 1
      while (c + run < size && row[c + run]) run += 1
      pathD += `M${c} ${r}h${run}v1h-${run}z`
      c += run
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><path fill="${fgColor}" d="${pathD}"/></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

watch(
  () => [props.value, props.errorCorrectionLevel, props.color],
  () => {
    svgUri.value = buildQrSvg(
      props.value || 'https://www.naiveui.com',
      props.errorCorrectionLevel || 'M',
      props.color || '#111827'
    )
  },
  { immediate: true }
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-qr-code {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: 8px;
}
.fmp-ui-qr-code__img {
  width: 100%;
  height: 100%;
}
.fmp-ui-qr-code__logo-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  box-sizing: border-box;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}
.fmp-ui-qr-code__logo {
  width: 100%;
  height: 100%;
}
</style>
