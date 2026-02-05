<template>
  <teleport to="body">
    <dialog>
      <transition name="fade">
        <div class="baseSpinner" v-if="show" @click="tryclose">
          <h2>
            <slot name="title"> </slot>
          </h2>
          <div class="error">
            <p>
              <slot name="content"> </slot>
            </p>
          </div>
          <button class="btn" @click="tryclose">close</button>
        </div>
      </transition>
      <div class="modal" v-if="show" @click="tryclose">
        <slot name="action"></slot>
      </div>
    </dialog>
  </teleport>
</template>
<script>
export default {
  props: {
    fixed: {
      type: Boolean,
      default: false,
    },
    show: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  emits: ["close"],

  methods: {
    tryclose() {
      if (this.fixed) {
        return;
      }
      this.$emit("close");
    },
  },
};
</script>
<style scoped>
.baseSpinner {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: column;
  width: 500px;
  transform: translate(-50%, -50%); /* Offset by 50% of its size */

  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  top: 50%;
  left: 50%;
  position: fixed;
  background: #fff;
  row-gap: 1rem;
  height: 40%;
}

h2 {
  text-align: left;
  width: 100%;
  font-size: 1.2rem;
  background: var(--header-bg-color);
  color: var(--header-text-color);
  padding: 0.8rem;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.fade-enter-active {
  transition: all 0.1s ease-out;
}
.fade-leave-active {
  transition: all 0.3s ease-in;
}
.fade-enter-to,
.fade-enter-from {
  opacity: 1;
  transform: scale(1);
}
.error {
  font-size: 1.2rem;
  width: 500px;
  text-align: left;
  padding: 0.8rem;
  color: var(blackBT);
  padding: 0.8rem;
}
.btn {
  background: var(--header-bg-color);
  padding-left: 1rem;
  padding-right: 1rem;
  color: var(--header-text-color);
  position: fixed;
  bottom: 0.8rem;
  right: 0.8rem;
}
.modal {
  align-items: center;
  background: rgba(0, 0, 0, 0.7);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
}
</style>
