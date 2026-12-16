<script setup>
import advisingInformation from "@/data/advising-information.js";
</script>

<template>
  <section class="advising">
    <h2>Advising</h2>

    <div class="adivising-topics" v-for="topic in advisingInformation">
      <h3 v-if="topic.topic">{{topic.topic}}</h3>
      <p>{{topic.content}}</p>
    </div>

  </section>
</template>

<style scoped>

.advising {
  display: flex;
  flex-direction: column;
  h2 {
    font-size: 1rem;
    text-transform: capitalize;
  }

  .adivising-topics {
    h3 {
      font-size: 1rem;
      color: black;
      text-transform: capitalize;
    }

    p {
      text-align: left;
    }
  }
}

</style>