import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'vuetify/styles'
import router from "./router/index"
import i18n from "./i18n"

const app = createApp(App);
app.use(router);
app.use(i18n);
app.mount("#app");