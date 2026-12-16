<script setup>

import InnerLayout from "@/views/layouts/inner-layout.vue";
import TwoColumnLayout from "@/views/layouts/TwoColumnLayout.vue";
import UndergradNav from "@/views/undergraduate-students/UndergradNav.vue";
import {computed} from "vue";
import {useRoute} from 'vue-router';

const route = useRoute();

const isOnHomepage = computed(() => {
  return route.name === 'undergraduate-home';
})
</script>

<template>

  <inner-layout>

    <h1 v-if="isOnHomepage">Undergraduate Students</h1>

    <two-column-layout>
      <template #left-top>
        <h2 v-if="!isOnHomepage">Undergraduate Students</h2>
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

h2 {
  font-size: 0.8rem;
  text-align: left;
}

@media screen and (width >= 600px) {
  h1 {
    font-size: 1.8rem;
    text-align: right;
  }
}
</style>