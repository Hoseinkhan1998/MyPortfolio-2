import { createApp } from 'vue'
import './style.css'
import './club.css'
import App from './App.vue'
import router from "./router/index"
import i18n from "./i18n"
import { vBeat } from "./composables/useBeat"

const app = createApp(App);
app.use(router);
app.use(i18n);
app.directive("beat", vBeat);
app.mount("#app");