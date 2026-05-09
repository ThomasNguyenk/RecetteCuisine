import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
// import './assets/main.css' <--- Commente cette ligne avec //

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')