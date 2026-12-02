/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ICP_RECORD?: string
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
