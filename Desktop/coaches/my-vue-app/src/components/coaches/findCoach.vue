<template>
  <baseCont>
    <div class="checCoach">
      <h2>find your coach</h2>
      <form>
        <ul class="checkboxes">
          <li>
            <input
              type="checkbox"
              id="Frontend"
              checked
              @change="changedState($event)"
            />
            <label for="Frontend">Frontend</label>
          </li>
          <li>
            <input
              type="checkbox"
              id="Backend"
              checked
              @change="changedState($event)"
            />
            <label for="Backend">Backend</label>
          </li>
          <li>
            <input
              type="checkbox"
              id="Career"
              checked
              @change="changedState($event)"
            />
            <label for="Career">Career</label>
          </li>
          <li>
            <input
              type="checkbox"
              checked
              id="Fullstack"
              @change="changedState($event)"
            />
            <label for="Fullstack">Fullstack</label>
          </li>
        </ul>
      </form>
    </div>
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
      filters: {
        Frontend: true,
        Backend: true,
        Career: true,
        Fullstack: true,
      },
    };
  },

  methods: {
    changedState(event) {
      const inputID = event.target.id;
      const inputChecked = event.target.checked;
      const newchange = {
        ...this.filters,
        [inputID]: inputChecked,
      };
      this.filters = newchange;
      this.$emit("changedState", newchange);
      console.log(newchange);
    },
  },
};
</script>
<style scoped>
.checkboxes {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 1rem;
  flex-wrap: wrap;
}
.checCoach {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  flex-wrap: wrap;
  row-gap: 1rem;
}
h2 {
  color: var(--loginText);
  text-transform: capitalize;
}

li {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 0.5rem;
  flex-wrap: wrap;
  color: var(--loginText);
  font-weight: 550;
}
</style>
