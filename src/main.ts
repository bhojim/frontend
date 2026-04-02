import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/main.css' // ← import your global CSS here
import './assets/site.css'
// import '@syncfusion/ej2-base/styles/material.css'
import '@syncfusion/ej2-vue-schedule/styles/bootstrap.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
