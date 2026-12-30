<template fmp-mode="native">
  <text v-if="props.inline" class="fmp-ui-code-inline" user-select>{{ inlineText }}</text>
  <scroll-view v-else :scroll-x="!props.wordWrap" class="fmp-ui-code">
    <view
      v-for="line in lines"
      :key="line.rowKey"
      class="fmp-ui-code__line"
      :class="{ 'fmp-ui-code__line--wrap': props.wordWrap }"
    >
      <text v-if="props.showLineNumbers" class="fmp-ui-code__ln">{{ line.ln }}</text>
      <text class="fmp-ui-code__tokens" user-select><text
          v-for="tok in line.tokens"
          :key="tok.tokKey"
          :class="'fmp-ui-code__tok--' + tok.kind"
        >{{ tok.val }}</text></text>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CodeProps } from './types'

type TokenKind = 'plain' | 'kw' | 'str' | 'num' | 'cmt'

interface CodeTokenView {
  tokKey: string
  kind: TokenKind
  val: string
}

interface CodeLineView {
  rowKey: string
  ln: string
  tokens: CodeTokenView[]
}

defineOptions({ name: 'NCode' })

const props = withDefaults(defineProps<CodeProps>(), {
  code: '',
  language: 'ts',
  showLineNumbers: false,
  wordWrap: false,
  inline: false,
  trim: true
})

const lines = ref<CodeLineView[]>([])

const inlineText = computed(() => {
  const raw = props.code || ''
  return props.trim ? raw.trim() : raw
})

const KEYWORDS = [
  'import', 'from', 'export', 'default', 'const', 'let', 'var', 'function',
  'return', 'if', 'else', 'for', 'while', 'async', 'await', 'type', 'interface',
  'true', 'false', 'null', 'undefined', 'new', 'class', 'extends'
]

function tokenizeLine(src: string, lineIdx: number): CodeTokenView[] {
  if (!src) {
    return [{ tokKey: `t-${lineIdx}-0`, kind: 'plain', val: ' ' }]
  }
  const tokenRe = /(\/\/.*$|'(?:\\.|[^'])*'|"(?:\\.|[^"])*"|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g
  const out: CodeTokenView[] = []
  let last = 0
  let seq = 0
  let match = tokenRe.exec(src)
  while (match !== null) {
    if (match.index > last) {
      out.push({ tokKey: `t-${lineIdx}-${seq++}`, kind: 'plain', val: src.slice(last, match.index) })
    }
    const word = match[0]
    const ch = word.charAt(0)
    let kind: TokenKind = 'plain'
    if (word.startsWith('//')) kind = 'cmt'
    else if (ch === '\'' || ch === '"' || ch === '`') kind = 'str'
    else if (ch >= '0' && ch <= '9') kind = 'num'
    else if (KEYWORDS.includes(word)) kind = 'kw'
    out.push({ tokKey: `t-${lineIdx}-${seq++}`, kind, val: word })
    last = match.index + word.length
    match = tokenRe.exec(src)
  }
  if (last < src.length) {
    out.push({ tokKey: `t-${lineIdx}-${seq++}`, kind: 'plain', val: src.slice(last) })
  }
  return out
}

watch(
  () => [props.code, props.trim, props.language],
  () => {
    const raw = props.code || ''
    const source = props.trim ? raw.trim() : raw
    const rawLines = source.split(/\r?\n/)
    const width = `${rawLines.length}`.length
    lines.value = rawLines.map((text, idx) => {
      const numStr = `${idx + 1}`
      const padded = numStr.length < width ? ' '.repeat(width - numStr.length) + numStr : numStr
      return {
        rowKey: `ln-${idx}`,
        ln: padded,
        tokens: tokenizeLine(text, idx)
      }
    })
  },
  { immediate: true }
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-code-inline {
  padding: 2px 6px;
  border-radius: 4px;
  background: rgb(243, 243, 245);
  color: rgb(208, 48, 80);
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
.fmp-ui-code {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: rgb(250, 250, 252);
}
.fmp-ui-code__line {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  white-space: pre;
}
.fmp-ui-code__line--wrap {
  white-space: pre-wrap;
  word-break: break-all;
}
.fmp-ui-code__ln {
  flex-shrink: 0;
  margin-right: 12px;
  color: rgb(168, 174, 182);
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.65;
}
.fmp-ui-code__tokens {
  color: rgb(36, 41, 47);
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.65;
}
.fmp-ui-code__tok--kw {
  color: #cf222e;
  font-weight: 600;
}
.fmp-ui-code__tok--str {
  color: #0a3069;
}
.fmp-ui-code__tok--num {
  color: #0550ae;
}
.fmp-ui-code__tok--cmt {
  color: #6e7781;
}
</style>
