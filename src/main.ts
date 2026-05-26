import { createApp } from 'vue'
import DataVVue3 from '@kjgl77/datav-vue3'
import '@kjgl77/datav-vue3/dist/style.css'
import './style.css'
import App from './App.vue'
import i18n from './i18n'
import { installECharts } from './plugins/echarts'
import router from './router'

const app = createApp(App)

app.use(router).use(i18n).use(DataVVue3)
installECharts(app)

app.mount('#app')
