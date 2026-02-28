import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "amfe-flexible";
import "./assets/styles/style.css";

const app = createApp(App);
app.use(router);
app.mount("#app");
const vConsole = await import("vconsole");
new vConsole.default();
