import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createDiscreteApi } from 'naive-ui'
import App from './App.vue'

// Import global styles
import './platform/styles.css'

const app = createApp(App)

app.use(createPinia())

// Create Naive UI discrete APIs for message, dialog, notification, etc.
const { message, dialog, notification, loadingBar } = createDiscreteApi([
  'message',
  'dialog',
  'notification',
  'loadingBar'
])

// Provide discrete APIs globally for use in components
app.provide('message', message)
app.provide('dialog', dialog)
app.provide('notification', notification)
app.provide('loadingBar', loadingBar)

app.mount('#app')
