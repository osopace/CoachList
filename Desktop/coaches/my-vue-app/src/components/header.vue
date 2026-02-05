<template>
  <header class="head">
    <div class="logo">
      <h1>Find a coach</h1>
      <div>
        <ion-icon
          name="menu-sharp"
          class="menuCon menu-list"
          @click="showList"
        ></ion-icon>
      </div>
    </div>
    <div class="menu">
      <ion-icon
        name="close-sharp"
        class="menuCon menu-cancel"
        @click="showList"
      ></ion-icon>
      <ul>
        <li @click="navigate">
          <router-link to="/"><button>All coaches</button></router-link>
        </li>
        <li @click="navigate">
          <router-link to="/request"><button>Requests</button></router-link>
        </li>
        <li @click="handleclick">
          <ion-icon
            :name="mode === 'light' ? 'moon-outline' : 'moon'"
            class="Ioncon"
          ></ion-icon>
        </li>
        <li @click="logNAV">
          <button class="details">{{ subcaption }}</button>
        </li>
      </ul>
    </div>
  </header>
</template>
<script>
export default {
  data() {
    return {
      mode: "Login",
      formisValid: true,
      mode: "light",
    };
  },
  computed: {
    auth() {
      return this.$store.getters.authentification;
    },
    subcaption() {
      if (this.auth) {
        return "Logout";
      } else {
        return "Login";
      }
    },
  },

  mounted() {
    const heading = document.querySelector(".head");
    window.addEventListener("scroll", () => {
      const scrolly = window.pageYOffset;
      if (scrolly > 50) {
        heading.classList.add("scrolled");
      } else {
        heading.classList.remove("scrolled");
      }
    });
  },
  methods: {
    // scroll() {
    //   const heading = document.querySelector(".head");
    //   window.addEventListener("scroll", () => {
    //     const scrolly = window.pageYOffset;
    //     if (scrolly > 20) {
    //       heading.style.backgroundColor = "var(--header-bg-colorMainT)";
    //       console.log("gloryy");
    //     } else {
    //       heading.style.backgroundColor = "var(--header-bg-colorMain)";
    //       console.log("not glory");
    //     }
    //   });
    // },
  },
  created() {
    this.submitBtn;
    console.log(this.auth);
  },
  methods: {
    submitBtn() {
      if (this.auth) {
        this.mode = "Logout";
      } else {
        this.mode = "Login";
      }
    },
    handleclick() {
      this.Modes();
      this.navigate();
    },
    logNAV() {
      this.log();
      this.navigate();
    },
    showList() {
      const menu = document.querySelector(".menu");
      menu.classList.toggle("cancel");
      console.log("clicked");
    },
    log() {
      if (this.subcaption === "Logout" && this.auth) {
        this.$store.dispatch("Logout");
        this.$router.replace("/");
      } else {
        this.$router.replace("/Auth");
        console.log(this.subcaption);
      }
    },
    navigate() {
      const menu = document.querySelector(".menu");
      menu.classList.remove("cancel");
    },
    Modes() {
      const body = document.querySelector("body");
      const menu = document.querySelector(".menu");
      if (this.mode === "light") {
        this.mode = "dark";
        document.documentElement.style.setProperty("--loginText", "#faf6ff");
        document.documentElement.style.setProperty("--btnColor", "#200e32");
        body.style.backgroundColor = "#180b25";
        if (window.innerWidth <= 600) {
          menu.style.backgroundColor = "var(--btnColor)";
        } else {
          menu.style.backgroundColor = "transparent";
        }
      } else {
        this.mode = "light";
        document.documentElement.style.setProperty("--loginText", "#28123e");
        document.documentElement.style.setProperty("--btnColor", " #fff");
        body.style.backgroundColor = "#faf6ff";
        if (window.innerWidth <= 600) {
          menu.style.backgroundColor = " #f5edff";
        } else {
          menu.style.backgroundColor = "transparent";
        }
      }
    },
  },
};
</script>
<style scoped>
.menuCon {
  display: none;
}
.menu {
  background: none;
}
.head {
  background-color: var(--header-bg-colorMain);
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: var(--padding) 2.5rem;
  position: fixed;
  flex-wrap: wrap;
  z-index: 2;
  top: 0;
  left: 0;
  right: 0;
}
.scrolled {
  background-color: var(--header-bg-colorMainT);
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px,
    rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
}
ul {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  flex-wrap: wrap;

  column-gap: 0.4rem;
}

button {
  color: var(--loginText);
  background: none;
  border: 2px solid transparent; /* Reserve space */
  padding: 10px 20px;
  transition: all 0.2s ease;
}
button:hover {
  border: 2px solid var(--loginText);
}
button.details:hover {
  background: var(--loginText);
  color: var(--login);
  border: 2px solid var(--login);
}
.details {
  background: var(--login);
  color: var(--loginText);
  border: 2px solid var(--loginText);
}
h1 {
  color: var(--btnColor);
}
.Ioncon {
  width: 1.5rem;
  height: 1.5rem;
  color: var(--loginText);
  cursor: pointer;
}

@media screen and (max-width: 700px) {
  ul {
    column-gap: 0.2rem;
  }
  button {
    padding: 6px 10px;
  }
}
@media screen and (max-width: 600px) {
  .logo,
  .menu {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    flex-wrap: wrap;
  }
  ul {
    /* display: none; */
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    text-align: left;
    row-gap: 0.6rem;
  }

  /* .Ioncon {
    display: none;
  } */
  .details {
    background: none;
    border: none;
  }
  .menuCon {
    display: block;
    width: 1.6rem;
    height: 1.6rem;
    color: var(--loginText);
    cursor: pointer;
    margin-right: 1rem;
    text-align: left;
  }

  .menu {
    display: none;
    height: 100%;
    position: fixed;
    top: 0;
    right: 0;
    padding: var(--padding);
    background: #f5edff;
  }
  .menu.cancel {
    display: block;
    scroll-margin: 0;
  }
}
</style>
