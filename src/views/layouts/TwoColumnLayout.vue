<script setup>

</script>

<template>

  <section class="two-column-layout">

    <section class="left-side">
      <div class="top">

        <slot name="left-top">

        </slot>

      </div>

      <div class="bottom">

        <slot name="left-bottom">

        </slot>

      </div>
    </section>

    <section class="right-side">

      <slot name="right-side">

      </slot>

    </section>

  </section>

</template>

<style scoped>
section.two-column-layout {
  display: flex;
  gap: 10px;
  min-height: 500px;

  section {
    &.left-side {
      width: 35%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-right: black dashed 1px;
    }

    &.right-side {
      width: 65%;
    }
  }
}
</style>