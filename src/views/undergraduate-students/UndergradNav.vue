<script setup>

</script>

<template>
  <section class="undergrad-nav">
    <div class="nav-links">
      <router-link :to="{ name: 'undergraduate-advising'}">Advising</router-link>
      <router-link :to="{ name: 'requirements'}">Requirements</router-link>
      <router-link :to="{ name: 'scholarships'}">Scholarships</router-link>
      <router-link :to="{ name: 'graduation'}">Graduation</router-link>
      <router-link :to="{ name: 'handbook'}">Handbook</router-link>
      <router-link :to="{ name: 'student-advisory-committee'}">Student Advisory Committee</router-link>
      <router-link :to="{ name: 'phi-alpha-theta'}">Phi Alpha Theta</router-link>
    </div>
  </section>
</template>

<style scoped>

</style>