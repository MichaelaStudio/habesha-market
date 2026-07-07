import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

import "./assets/styles/index.css";

const app = createApp(App);

app.config.errorHandler = (err, instance, info) => {
  // Surface errors that would otherwise be swallowed by Vue's default handling.
  console.error(`[Vue error] ${info}`, err);
};

app.use(createPinia());
app.use(router);

app.mount("#app");