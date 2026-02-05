import { createApp, defineAsyncComponent } from "vue";

import App from "./App.vue";
import router from "./router";
import store from "./vuex";
// import basePinner from "./components/basePinner.vue";
// import baseCon from "./components/baseCont.vue";

const basePinner = defineAsyncComponent(() =>
  import("./components/basePinner.vue")
);
const baseCon = defineAsyncComponent(() => import("./components/baseCont.vue"));
const app = createApp(App);
app.component("base-pinner", basePinner);
app.component("base-con", baseCon);
app.use(store);
app.use(router);
app.mount("#app");
