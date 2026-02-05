<template>
  <div class="container">
    <base-con mode="left" class="formed">
      <form @submit.prevent="submitBtn" class="formctrl">
        <div class="form-header">
          <label for="email">Email</label>
          <input type="email" class="view" id="email" v-model.trim="email" />
        </div>
        <div class="form-header">
          <label for="password">Password</label>
          <div class="fm">
            <input :type="typeCaption" id="password" v-model.trim="password" />
            <ion-icon
              :name="typeCaption === 'text' ? 'eye-outline' : 'eye-off-outline'"
              class="Ioncon"
              @click="view"
            ></ion-icon>
          </div>
        </div>
        <div class="contrl">
          <button class="details">{{ submitBtnText }}</button>
          <button @click="switcmode" class="contact">
            {{ switchModeText }}
          </button>
        </div>
      </form>
    </base-con>
  </div>
</template>
<script>
export default {
  data() {
    return {
      email: "",
      password: "",
      formisValid: true,
      mode: "login",
      typeCaption: "password",
    };
  },
  computed: {
    submitBtnText() {
      if (this.mode === "Login") {
        return "Login";
      } else {
        return "Sign up";
      }
    },
    switchModeText() {
      if (this.mode === "Login") {
        return "Sign up";
      } else {
        return "Login";
      }
    },
  },
  methods: {
    async submitBtn() {
      try {
        if (this.mode === "Login") {
          this.formisValid = true;
          await this.$store.dispatch("loginIn", {
            email: this.email,
            password: this.password,
          });
          const regURL = "/" + (this.$route.query.direct || "");
          this.$router.replace(regURL);
        } else {
          this.formisValid = true;
          await this.$store.dispatch("signUp", {
            email: this.email,
            password: this.password,
          });

          this.$router.replace("/");
        }
      } catch (error) {
        this.formisValid = false;
        console.error("An error occurred:", error);
      }
    },
    view() {
      if (this.typeCaption === "text") {
        this.typeCaption = "password";
        console.log(this.typeCaption);
      } else {
        this.typeCaption = "text";
        console.log(this.typeCaption);
      }
    },
    switcmode() {
      if (this.mode === "Login") {
        console.log(this.mode);
        return (this.mode = "Sign up");
      } else {
        return (this.mode = "Login");
      }
    },
  },
};
</script>

<style scoped>
.form-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
  row-gap: 0.5rem;
  width: 100%;
}
.fm,
.view {
  width: 100%;

  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 4px;

  background-color: light-dark(
    rgb(232, 240, 254),
    rgba(70, 90, 126, 0.4)
  ) !important;
}
input {
  font-size: 1rem;
  background: none;
  color: var(--loginText);

  outline: none;
  border: none;
  width: 100%;
}
.formctrl {
  width: 100%;
  display: flex;
  flex-direction: column;
}
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--loginText);
}
.formed {
  width: 100%;
}
.contrl {
  display: flex;
  justify-content: flex-start;
  column-gap: 0.5rem;
}
button {
  padding: 0.5rem 1rem;
}
.view {
  position: relative;
}
.Ioncon {
  width: 1.3rem;
  height: 1.3rem;
  color: var(--loginText);
}

/* <ion-icon name="moon-outline"></ion-icon>*/
</style>
