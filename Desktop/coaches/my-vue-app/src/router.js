import { defineAsyncComponent } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import coach from "./components/coaches/coachItem.vue";
// import contact from "./components/coachContactCont.vue";
import request from "./components/pages/request.vue";
// import registration from "./components/pages/registerCoach.vue";
// import notFound from "./components/pages/notFound.vue";
// import Auth from "./components/pages/form.vue";
import store from "./vuex.js";

const Auth = defineAsyncComponent(() => import("./components/pages/form.vue"));
const contact = defineAsyncComponent(() =>
  import("./components/coachContactCont.vue")
);
const notFound = defineAsyncComponent(() =>
  import("./components/pages/notFound.vue")
);
const registration = defineAsyncComponent(() =>
  import("./components/pages/registerCoach.vue")
);

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: coach,
      // children: [
      //   {
      //     path: "/contact",
      //     component: contact,
      //   },
      // ],
    },
    {
      path: "/contact",
      component: contact,
    },
    {
      path: "/request",
      component: request,
      meta: {
        requireAuth: true,
      },
    },
    {
      path: "/registration",
      component: registration,
      meta: {
        requireAuth: true,
      },
    },
    {
      path: "/:notFound(.*)",
      component: notFound,
    },
    {
      path: "/Auth",
      component: Auth,
      meta: {
        requireNoAuth: true,
      },
    },
  ],
});
router.beforeEach(function (to, from, next) {
  if (to.meta.requireAuth && !store.getters.authentification) {
    next("/Auth");
  } else if (to.meta.requireNoAuth && store.getters.authentification) {
    next("/");
  } else {
    next();
  }
});
export default router;
