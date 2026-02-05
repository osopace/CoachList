<template>
  <div>
    <basecont :mode="left" class="items">
      <h1>Requests</h1>
      <ul v-if="maillent">
        <li v-for="(item, index) in mail" :key="index">
          <p>
            <a
              :href="
                'mailto:' +
                item.email +
                '?subject=feedback&body= welcome to coach center'
              "
              >{{ item.email }}</a
            >
          </p>
          <p>{{ item.message }}</p>
        </li>
      </ul>
      <p class="empty" v-else>Request is empty</p>
    </basecont>
  </div>
</template>
<script>
import basecont from "../baseCont.vue";

export default {
  components: {
    basecont,
  },
  computed: {
    mail() {
      return this.$store.getters.Coachmails;
    },
    maillent() {
      return this.$store.getters.maillent;
    },
  },
  created() {
    this.$store.dispatch("receivedRequest");
  },
};
</script>
<style scoped>
ul,
li {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  row-gap: 1rem;
}
.items {
  row-gap: 3rem;
}
li {
  padding: var(--padding);
  border: 2px solid #d1d0d2;
}
h1 {
  color: var(--header-bg-color);
}
li a {
  color: var(--header-bg-color);
}
.empty {
  margin-top: -1rem;
  margin-bottom: 1rem;
  color: #3e2a51;
  font-size: 1.1rem;
}
</style>
