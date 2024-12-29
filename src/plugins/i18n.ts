import type { App } from 'vue'

/**
 * $END$
 * @author tylerzzheng
 */
export default {
  install: (app: App) => {
    app.config.globalProperties.$toUpperCase = (key: string | undefined) => {
      if (typeof key === 'string') {
        return key.toUpperCase()
      } else {
        return undefined
      }
    }
  }
}
