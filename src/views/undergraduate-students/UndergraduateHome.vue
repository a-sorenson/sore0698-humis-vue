<script setup>

</script>

<template>
  <section class="undergrad-home">
    <img src="../../assets/files/students.png" alt="Students" />

    <p>
      History lies at the center of a liberal arts education. History
      courses convey our collective knowledge of the human past
      and emphasize written and oral skills, analysis and critical
      thinking, and the ability to assess conflicting interpretations.
      These skills prepare students for the responsibilities of
      citizenship and cultivate an awareness of the complexities
      of life. History provides valuable preparation for careers
      in university and college teaching and research, primary
      and secondary education, law, government, public service,
      journalism, libraries and museums, international business,
      and medicine.
    </p>

    <router-link class="more-link" :to="{ name: 'undergraduate-advising'}">>> More Reasons to study history</router-link>
  </section>
</template>

<style scoped>
  .undergrad-home {
    img {
      width: 100%;
      border-radius: 20px;
    }

    p {
      font-size: 0.8rem;
    }

    a.more-link {
      color: var(--burgundy);
      text-decoration: none;
      text-transform: uppercase;
      font-size: 0.7rem;
      font-weight: bold;

      &:hover {
        text-decoration: underline;
      }
    }
  }
</style>