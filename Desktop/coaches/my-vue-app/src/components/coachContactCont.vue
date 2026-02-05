<template>
  <div>
    <base-cont mode="left">
      <ul>
        <li v-for="regCoach in name" :key="regCoach.name" class="card">
          <h2>{{ regCoach.name }}</h2>
          <p>{{ regCoach.hours }}$/hours</p>
        </li>
      </ul>
    </base-cont>
    <base-cont mode="left">
      <nav>
        <h2>Interested? Reach out now</h2>
        <button class="details">contact</button>
      </nav>
      <form @submit.prevent="requestedList" class="info">
        <li class="inbox">
          <label for="email">Your Email</label>
          <input type="email" ref="mail" required class="mailBox" />
        </li>
        <li class="inbox">
          <label for="message">Message</label>
          <textarea
            ref="message"
            class="mesBox"
            rows="5"
            placeholder="Type your message..."
          ></textarea>
        </li>
        <li class="sendMes">
          <button class="details" type="submit">send Message</button>
        </li>
      </form>
    </base-cont>
    <base-cont mode="left">
      <ul class="aCoach">
        <li v-for="skill in name" :key="skill.name">
          <ul class="career">
            <li v-for="career in skill.career" :key="career">
              <button :class="career">
                {{ career }}
              </button>
            </li>
          </ul>
        </li>
        <li>I'm a coach</li>
      </ul>
    </base-cont>
  </div>
</template>
<script>
import baseCont from "./baseCont.vue";
export default {
  components: {
    baseCont,
  },

  computed: {
    name() {
      return this.$store.getters.contactReg;
    },
  },

  methods: {
    requestedList() {
      if (!this.$refs.mail.value || !this.$refs.message.value) {
        alert("Please fill in all fields.");
        return;
      } else {
        this.$store.dispatch("sendRequest", {
          mail: this.$refs.mail.value,
          message: this.$refs.message.value,
        });

        this.$router.push("/");
      }

      // try {
      //   await this.$store.dispatch("sendRequest", {
      //     mail: this.$refs.mail.value,
      //     message: this.$refs.message.value,
      //   });
      //   this.$router.push("/");
      // } catch (error) {
      //   console.log(this.name[0].id);
      // }
    },
  },
};
</script>
<style scoped>
.card,
nav,
.info {
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  padding: var(--padding);
  flex-wrap: wrap;
  width: 100%;
}
.info {
  border: 2px solid #d1d0d2;
  border-radius: 20px;
}
.career {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  column-gap: 1rem;
  flex-wrap: wrap;
}
.aCoach {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 1rem;
}
.inbox {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  row-gap: 0.7rem;
}
.sendMes {
  margin: 0 auto;
}
.mailBox,
.mesBox {
  padding: 0.3rem;
  width: 100%;
  font-size: 0.9rem;
  border: 2px solid #d1d0d2;
  outline: none;
  font-family: inherit;
}
.mesBox {
  height: 10rem;
  line-height: 1.5rem;
  resize: vertical;
  box-sizing: border-box;
  vertical-align: top;
}
.info label {
  font-weight: 600;
  font-size: 0.9rem;
}
</style>
