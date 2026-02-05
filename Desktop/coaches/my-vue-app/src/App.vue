<template>
  <!-- <div class="loader"></div> -->
  <div>
    <heade></heade>
    <div class="scroll">
      <router-view v-slot="slotProps">
        <transition name="route" mode="out-in">
          <component :is="slotProps.Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>
<script>
// import findCoach from "./components/coaches/findCoach.vue";
import heade from "./components/header.vue";
export default {
  components: {
    heade,
  },
  computed: {
    didLogout() {
      return this.$store.getters.setLogout;
    },
  },

  created() {
    this.$store.dispatch("autoLogin");
    // this.$store.dispatch("autoLogout");
  },
  watch: {
    didLogout(curValue, oldValue) {
      if (curValue && oldValue !== curValue) {
        this.$router.replace("/");
      }
    },
  },
};
</script>
<style>
:root {
  --main-btn-color: #e2e8ed;
  --minor-btn-color: #f1ecf3;
  --minor-btn-bg-color: #7c1e89;
  --main-bg-color: #eff3f6;
  --header-bg-colorMain: #cba3ff;
  --header-bg-colorMainT: #bb91f2b3;
  --header-bg-color: #7c1e89;
  --hover-color: #42b983;
  --hover-bg-color: #35495e;
  --header-text-color: #e9eef3;
  --padding: 1.2rem;
  --font: 1.2rem;
  --blackBT: #5b4571;
  --btnColor: #fff;
  --Frontend: #6f00ff;
  --Backend: #b53389;
  --Fullstack: #4b0082;
  --career: #7b68ee;
  --login: #cba3ff;
  --loginText: #28123e;
  --light: #faf6ff;

  /* color: #141019; body */
  /* color: #292133;  bordr */
  /* color: #292133;  bordr */
  /* color: #292133;  text */

  /* --header-text-hover-color: #42b983; */
  /* --header-text-hover-bg-color: #35495e; */
}
button {
  border: 2px solid var(--main-btn-color);
  border-radius: 20px;
  padding: 0.6rem;
  width: fit-content;
  font-size: 1.1rem;
  color: var(--btnColor);
}

.scroll {
  margin-top: 8rem;
  padding: 0 2.5rem;
}
.headers {
  background: var(--header-bg-colorMainT);
}
.Frontend {
  background: var(--Frontend);
}
.Backend {
  background: var(--Backend);
}
/* HTML: <div class="loader"></div> */

.route-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}
.route-enter-active {
  opacity: 1;
  transform: translateY(30px);
  transition: all 0.3s ease-out;
}
.route-leave-active {
  opacity: 1;
  transform: translateY(30px);
  transition: all 0.3s ease-in;
}
.route-enter-to,
.route-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.Fullstack {
  background: var(--Fullstack);
}
.Career {
  background: var(--career);
}
.contact {
  background: #fff;
  color: var(--blackBT);
  border-color: var(--blackBT);
}
.details {
  background: var(--loginText);
  border-color: var(--light);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "poppins", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  list-style: none;
}
body {
  background-color: white;
  color: var(--loginText);
}
</style>
