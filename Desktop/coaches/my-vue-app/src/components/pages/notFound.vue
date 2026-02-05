<template>
  <base-con mode="left" class="notFound">
    <h2>Page Not Found</h2>
    <p>
      Sorry, the page you are looking for does not exist. maybe check out all
      our <router-link to="/" class="coach">coaches</router-link>
    </p>
  </base-con>
</template>
<style scoped>
.notFound {
  row-gap: 1.5rem;
  color: #1e0034;
  filter: blur(0.4px);
  line-height: 1.6rem;
  font-weight: 600;
}
.coach {
  text-transform: uppercase;
}
</style>
