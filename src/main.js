import './assets/main.css'
import 'remixicon/fonts/remixicon.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.config.globalProperties.$formatIdr = function (value) {
  if (value === null || value === undefined) return 'Rp 0'

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value)
}

app.use(createPinia())
app.use(router)

app.mount('#app')
