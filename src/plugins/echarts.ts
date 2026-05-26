import type { App, InjectionKey } from 'vue'
import * as echarts from 'echarts'
import 'echarts-gl'

export const EChartsKey: InjectionKey<typeof echarts> = Symbol('echarts')

export function installECharts(app: App) {
  app.config.globalProperties.$echarts = echarts
  app.provide(EChartsKey, echarts)
}

export { echarts }

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $echarts: typeof echarts
  }
}
