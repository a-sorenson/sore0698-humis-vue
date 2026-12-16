<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergraduate-students/UndergradNav.vue";

</script>

<template>

  <inner-layout>

    <h1>Undergraduate Students</h1>

    <two-column-layout>
      <template #left-top>
        <undergrad-nav/>
      </template>

      <template #left-bottom>

      </template>

      <template #right-side>
        <router-view/>
      </template>
    </two-column-layout>

  </inner-layout>

</template>

<style scoped>
h1 {
  font-size: 1.5rem;
  text-align: center;
  border-bottom: var(--burgundy) solid 10px;
  line-height: 0.6;
}

@media screen and (width >= 600px) {
  h1 {
    font-size: 1.8rem;
    text-align: right;
  }
}
</style>