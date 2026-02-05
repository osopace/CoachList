<template>
  <baseCont mode="left">
    <h2>Register as a coach</h2>
    <form @submit.prevent="register" class="formCtrl">
      <ul class="data">
        <li>
          <label for="name">Name</label>
          <input class="info" ref="name" type="text" id="name" required />
        </li>
        <li>
          <label for="LastName">LastName</label>
          <input
            class="info"
            ref="LastName"
            type="text"
            id="LastName"
            required
          />
        </li>
        <li>
          <label for="Description">Description</label>
          <textarea
            id="Description"
            rows="5"
            ref="Description"
            placeholder="describe your role here..."
          ></textarea>
        </li>
        <li>
          <label for="Rate">Hourly Rate</label>
          <input class="info" ref="hours" type="text" id="Rate" required />
        </li>
      </ul>
      <div class="expertise">
        <p>Areas of Expertise</p>
        <ul class="roles">
          <li>
            <input
              type="checkbox"
              @change="selectCareer($event)"
              value="Frontend"
              id="Frontend"
            />
            <label for="Frontend">Frontend</label>
          </li>
          <li>
            <input
              type="checkbox"
              @change="selectCareer($event)"
              value="Backend"
              id="Backend"
            />
            <label for="Backend">Backend</label>
          </li>
          <li>
            <input
              type="checkbox"
              @click="selectCareer($event)"
              value="Fullstack"
              id="Fullstack"
            />
            <label for="Fullstack">Fullstack</label>
          </li>

          <li>
            <!-- <router-link to="/"> -->
            <button class="details reg" type="submit">Register</button>
            <!-- </router-link> -->
          </li>
        </ul>
      </div>
    </form>
  </baseCont>
</template>
<script>
import baseCont from "../baseCont.vue";
export default {
  components: {
    baseCont,
  },
  data() {
    return {
      career: [],
    };
  },
  methods: {
    selectCareer(event) {
      const checkboxes = event.target.value;
      const isChecked = event.target.checked;
      if (isChecked) {
        if (!this.career.includes(checkboxes)) {
          this.career.push(checkboxes);
        } else {
          const filter = this.career.filter((item) => item !== checkboxes);
        }
      }
    },
    async register() {
      if (this.$refs.name.value && this.$refs.LastName.value) {
        await this.$store.dispatch("RegisterCoach", {
          name: `${this.$refs.name.value} ${" " + this.$refs.LastName.value}`,
          hours: this.$refs.hours.value,
          id: this.$refs.name.value,
          career: this.career,
          
        });
        console.log("Registration successful");
        this.$router.replace("/");
      } else {
        console.log("Please fill in all fields");
      }
    },
  },
};
</script>
<style scoped>
.expertise {
  display: flex;
  flex-direction: column;
  row-gap: 0.7rem;
}
p {
  font-weight: 600;
}
h2 {
  padding: var(--padding);
}
.formCtrl {
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  width: 100%;
  flex-wrap: wrap;
  padding: var(--padding);
}

.data {
  display: flex;
  flex-direction: column;
  width: 100%;
  row-gap: 1rem;
}
.reg {
  margin-top: 0.3rem;
  padding: 0.5rem 1rem;
}
.roles {
  display: flex;
  flex-direction: column;
  row-gap: 0.3rem;
  font-weight: 500;
}
.roles li {
  display: flex;
  justify-content: flex-start;
  column-gap: 0.6rem;
  align-items: center;
}
.data li {
  display: flex;
  flex-direction: column;
  width: 100%;
  row-gap: 0.7rem;
}
.info {
  padding: 0.3rem;
  font-size: 0.9rem;
  border: 2px solid #d1d0d2;
  outline: none;
  font-family: inherit;
}
.data label {
  font-weight: 600;
}
textarea {
  height: 10rem;
  line-height: 1.5rem;
  resize: vertical;
  box-sizing: border-box;
  vertical-align: top;
  padding: 0.3rem;

  font-size: 0.9rem;
  border: 2px solid #d1d0d2;
  outline: none;
  font-family: inherit;
}
</style>
