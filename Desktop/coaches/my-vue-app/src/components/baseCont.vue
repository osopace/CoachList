<template>
  <div class="baseCont" :class="mode">
    <slot></slot>
  </div>
</template>
<script>
export default {
  name: "baseCont",
  props: {
    mode: {
      type: String,
      default: "baseCont",
    },
  },
};
</script>
<style scoped>
.baseCont {
  max-width: 600px;
  border-radius: 10px;
  margin: 2rem auto;
  height: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: var(--btnColor);
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
  flex-wrap: wrap;
}
.left {
  justify-content: center;
  align-items: flex-start;
}
</style>
