import { ComponentCustomProperties } from 'vue'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $formatIdr: (value: number | null | undefined) => string
  }
}

export {}
