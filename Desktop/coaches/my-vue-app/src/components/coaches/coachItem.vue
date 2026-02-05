<template>
  <div>
    <find-coach @changedState="setItem"></find-coach>

    <base-pinner @close="tryClose" :show="!!error">
      <template #title>
        <h2>{{ headeRR }}</h2>
      </template>
      <template #content>
        <p>{{ error }}</p>
      </template>
    </base-pinner>
    <basecont class="lod">
      <div class="load-body" v-if="loading">
        <div class="loader"></div>
      </div>
      <div class="register">
        <button class="refresh contact" @click="refreshed">Refresh</button>
        <router-link v-if="isloggedIn" to="/registration"
          ><button class="details">Registration as a Coach</button></router-link
        >
        <router-link v-if="!isloggedIn" to="/Auth?direct=registration"
          ><button class="details">
            Login to register as Coach
          </button></router-link
        >
      </div>

      <ul>
        <li v-if="coach.length <= 0" class="empty">(:-) No coach found</li>
        <li v-for="coaches in coach" :key="coaches.id" class="card">
          <basecont>
            <div class=".containe">
              <nav>
                <h2>{{ coaches.name }}</h2>
                <p>{{ coaches.hours }}$/hours</p>

                <ul>
                  <li v-for="career in coaches.career" :key="career">
                    <button :class="career">{{ career }}</button>
                  </li>
                </ul>
              </nav>
              <ul class="actions">
                <router-link to="/contact">
                  <li>
                    <button class="contact" @click="addName(coaches.name)">
                      Contact
                    </button>
                  </li></router-link
                >
                <li><button class="details">Details</button></li>
              </ul>
            </div>
          </basecont>
        </li>
      </ul>
    </basecont>
  </div>
</template>

<script>
import basecont from "../baseCont.vue";
import BasePinner from "../basePinner.vue";
import findCoach from "./findCoach.vue";

export default {
  name: "coachItem",
  components: {
    basecont,
    findCoach,
    BasePinner,
  },
  data() {
    return {
      filter: {
        Frontend: true,
        Backend: true,
        Career: true,
        Fullstack: true,
      },
      error: null,
      loading: false,
      name: null,
      headeRR: "ERROR ERROR",
      hour: null,
      caption: "Register as a Coach",
    };
  },

  computed: {
    isloggedIn() {
      return this.$store.getters.authentification;
    },
    coach() {
      const coaches = this.$store.getters.detail;

      return coaches.filter((coach) => {
        const careers = coach.career || [];

        if (this.filter.Frontend && careers.includes("Frontend")) {
          return true;
          console.log("Frontend");
        } else if (this.filter.Backend && careers.includes("Backend")) {
          return true;
        } else if (this.filter.Career && careers.includes("Career")) {
          return true;
        } else if (this.filter.Fullstack && careers.includes("Fullstack")) {
          return true;
        } else {
          return false;
        }
      });
    },
  },
  created() {
    this.loading = true;
    this.loadData();

    setTimeout(() => {
      this.loading = false;
    }, 2000);
  },

  methods: {
    setItem(newchange) {
      this.filter = newchange;
    },

    async loadData() {
      try {
        await this.$store.dispatch("loadData");
        console.log("loadData called");
      } catch (error) {
        this.error = error.message || "This data does not exist";
        console.log(this.error);
      }
    },
    tryClose() {
      this.error = null;
    },
    refreshed() {
      this.loading = true;
      this.loadData();

      setTimeout(() => {
        this.loading = false;
      }, 2000);
    },

    async addName(name) {
      await this.$store.dispatch("getcontact", { name });
    },
  },
};
</script>
<style scoped>
.loader {
  width: 48px;
  height: 48px;
  border: 5px dotted var(--loginText);
  border-radius: 50%;
  display: inline-block;
  position: relative;
  margin-top: 11%;
  box-sizing: border-box;
  animation: rotation 2s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.empty {
  font-size: 1.2rem;
  font-weight: 500;
}
.leftside {
  align-items: none;
}
ul {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  column-gap: 1rem;
  flex-wrap: wrap;
  width: 100%;
}
.register {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}
.actions {
  justify-content: flex-end;
}
.card {
  width: 100%;
}
.refresh {
  margin-right: auto;
}
.load-body {
  display: flex;
  justify-content: center;
  align-items: flex-start;

  height: 100%;
  width: 100%;
  background: #5050e60b;
  position: absolute;
}
.lod {
  position: relative;
}
.containe {
  width: 100%;
  display: flex;
  flex-direction: column;
  row-gap: 0.7rem;
}
div {
  width: 100%;
}
nav {
  display: flex;
  flex-direction: column;
  row-gap: 0.6rem;
}
nav p {
  font-size: 1rem;
  font-weight: 550;
}
nav button {
  text-transform: capitalize;
}
</style>
