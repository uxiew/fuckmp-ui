import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { createContext, runInContext } from 'node:vm'
import { parse } from 'node-html-parser'
import { vi } from 'vitest'

export interface WeChatRelation {
  type: string
  target?: object
  linked?: (target: WeChatInstance) => void
  unlinked?: (target: WeChatInstance) => void
}

export interface WeChatOptions {
  properties?: Record<string, { type?: unknown; value?: unknown }>
  data?: Record<string, unknown> | (() => Record<string, unknown>)
  methods?: Record<string, (...args: unknown[]) => unknown>
  lifetimes?: Record<string, (...args: unknown[]) => unknown>
  observers?: Record<string, (...args: unknown[]) => void>
  behaviors?: object[]
  relations?: Record<string, WeChatRelation>
  [key: string]: unknown
}

export interface WeChatInstance {
  data: Record<string, unknown>
  viewData: Record<string, unknown>
  properties: Record<string, unknown>
  methods?: Record<string, (...args: unknown[]) => unknown>
  lifetimes?: Record<string, (...args: unknown[]) => unknown>
  observers?: Record<string, (...args: unknown[]) => void>
  behaviors?: object[]
  relations?: Record<string, WeChatRelation>
  triggerEvent: ReturnType<typeof vi.fn>
  setData: ReturnType<typeof vi.fn>
  [key: string]: unknown
}

export async function loadWeChatRegistration(
  output: string,
  path: string,
  register: 'App' | 'Component' | 'Page',
  runtimeModules = new Map<string, { exports: unknown }>(),
  globals: Record<string, unknown> = {}
): Promise<{ options: WeChatOptions; wxml: string; js: string; runtime: string }> {
  const jsPath = join(output, path + '.js')
  const [js, wxml] = await Promise.all([
    readFile(jsPath, 'utf8'),
    register === 'App' ? '' : readFile(join(output, path + '.wxml'), 'utf8')
  ])
  const runtimeRequest = js.match(/\(['"]([^'"]*\/runtime-injection\.js)['"]\)/)?.[1]
  if (!runtimeRequest) throw new Error('Missing runtime dependency')
  const runtimePath = join(dirname(jsPath), runtimeRequest)
  const runtime = await readFile(runtimePath, 'utf8')
  const cached = runtimeModules.get(runtimePath)
  const mod = cached ?? { exports: {} }
  const registration = vi.fn()
  const requireSetupModule = createRequire(resolve(jsPath))

  const sandbox: Record<string, unknown> = {
    ...globals,
    console,
    module: mod,
    Behavior: (definition: Record<string, unknown>) => ({ ...definition }),
    [register]: registration
  }
  const cjsKey = 'req' + 'uire'
  sandbox[cjsKey] = (id: string) => {
    if (id === runtimeRequest) return mod.exports
    const relPath = relative(output, resolve(dirname(jsPath), id)).replace(/\\/g, '/')
    if (
      id.startsWith('.') &&
      !relPath.startsWith('../') &&
      !isAbsolute(relPath) &&
      /(?:^|\/)__fmp_setup\/[^/]+\.js$/.test(relPath)
    ) {
      return requireSetupModule(id)
    }
    throw new Error(`Unexpected dependency: ${id}`)
  }

  const context = createContext(sandbox)
  if (!cached) {
    runInContext(`(function(module) {\n${runtime}\n})(module)`, context)
    runtimeModules.set(runtimePath, mod)
  }
  runInContext(js, context)
  if (registration.mock.calls.length !== 1) throw new Error(`Expected one ${register} registration`)
  const options = registration.mock.calls[0]![0] as WeChatOptions
  return { options, wxml, js, runtime }
}

const pendingRenders = new Set<Promise<void>>()

function applyNativePatch(data: Record<string, unknown>, patch: Record<string, unknown>) {
  for (const [key, value] of Object.entries(patch)) {
    const parts = [...key.matchAll(/\[(\d+)\]|([^.[\]]+)/g)].map(([, index, prop]) =>
      index === undefined ? prop! : Number(index)
    )
    let cursor: Record<string, unknown> | unknown[] = data
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i]!
      const array = typeof parts[i + 1] === 'number'
      const record = cursor as Record<string, unknown>
      const child = record[String(part)]
      if (!child || typeof child !== 'object' || Array.isArray(child) !== array) {
        record[String(part)] = array ? [] : {}
      }
      cursor = record[String(part)] as Record<string, unknown> | unknown[]
    }
    ;(cursor as Record<string, unknown>)[String(parts.at(-1)!)] = structuredClone(value)
  }
}

export function createWeChatInstance(
  options: WeChatOptions,
  props: Record<string, unknown> = {},
  onRender?: () => void
): WeChatInstance {
  const properties: Record<string, unknown> = {
    ...Object.fromEntries(
      Object.entries(options.properties ?? {}).map(([key, prop]) => [key, prop.value])
    ),
    ...props
  }
  const rawData = typeof options.data === 'function' ? options.data() : (options.data ?? {})
  const data: Record<string, unknown> = {
    ...structuredClone(rawData),
    ...properties
  }
  const viewData = structuredClone(data)

  const setData = vi.fn((patch: Record<string, unknown>, callback?: () => void) => {
    if (instance.setData === setData) applyNativePatch(data, patch)
    applyNativePatch(viewData, patch)
    options.observers?.['**']?.call(instance)
    if (callback) {
      const render = new Promise<void>(resolveTick => {
        setImmediate(() => {
          try {
            onRender?.()
            callback()
          } finally {
            resolveTick()
          }
        })
      })
      pendingRenders.add(render)
      void render.then(() => pendingRenders.delete(render))
    }
  })

  const instance: WeChatInstance = {
    ...options,
    ...(options.methods ?? {}),
    data,
    viewData,
    properties,
    triggerEvent: vi.fn(),
    setData
  }
  return instance
}

export function runWeChatLifecycle(instance: WeChatInstance, name: string, ...args: unknown[]) {
  const hook = instance.lifetimes?.[name] ?? (instance[name] as ((...a: unknown[]) => unknown) | undefined)
  return hook?.apply(instance, args)
}

export async function flushWeChatWatchers(): Promise<void> {
  do {
    await new Promise<void>(resolveTick => setImmediate(resolveTick))
  } while (pendingRenders.size > 0)
}

export function dispatchWeChatEvent(
  instance: WeChatInstance,
  wxml: string,
  selector: string,
  type: string,
  detail?: unknown,
  scope: Record<string, unknown> = {}
) {
  const element = parse(wxml).querySelector(selector)
  if (!element) throw new Error(`Missing event target: ${selector}`)
  const handlerName = ['bind:', 'bind', 'catch:', 'catch', 'capture-bind:', 'capture-catch:']
    .map(prefix => element.getAttribute(prefix + type))
    .find(Boolean)
  if (!handlerName) throw new Error(`Missing ${type} binding: ${selector}`)
  const dataset = Object.fromEntries(
    Object.entries(element.attributes).flatMap(([key, value]) => {
      if (!key.startsWith('data-')) return []
      const expression = value.match(/^\{\{\s*([\w$.]+)\s*\}\}$/)
      const evaluated = expression
        ? expression[1]!.split('.').reduce<unknown>((acc, part) => {
          if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[part]
          return undefined
        }, { ...instance.data, ...scope })
        : value
      return [[key.slice(5).replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase()), evaluated]]
    })
  )
  const handler = instance[handlerName] as ((event: unknown) => unknown) | undefined
  if (!handler) throw new Error(`Missing method ${handlerName} on instance`)
  return handler.call(instance, { type, currentTarget: { dataset }, detail })
}

export function setWeChatProperties(instance: WeChatInstance, patch: Record<string, unknown>) {
  for (const [key, value] of Object.entries(patch)) {
    instance.properties[key] = value
    instance.data[key] = structuredClone(value)
    instance.viewData[key] = structuredClone(value)
    instance.observers?.[key]?.call(instance, value)
  }
  instance.observers?.['**']?.call(instance)
}

export function linkWeChatRelations(child: WeChatInstance, ancestors: WeChatInstance[]): () => void {
  const links: Array<[WeChatRelation, WeChatInstance]> = []
  for (const relation of Object.values(child.relations ?? {})) {
    if (relation.type !== 'ancestor') continue
    const target = ancestors.find(
      ancestor =>
        Boolean(relation.target && ancestor.behaviors?.includes(relation.target)) &&
        Object.values(ancestor.relations ?? {}).some(
          rel => rel.type === 'descendant' && Boolean(rel.target && child.behaviors?.includes(rel.target))
        )
    )
    if (!target) continue
    relation.linked?.call(child, target)
    links.push([relation, target])
  }
  return () => {
    for (const [relation, target] of links) relation.unlinked?.call(child, target)
  }
}
