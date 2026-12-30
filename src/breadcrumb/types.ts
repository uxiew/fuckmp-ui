import type { Ref } from 'vue'

export interface BreadcrumbProps {
  separator?: string
}

export interface BreadcrumbContext {
  separator: Ref<string>
}
