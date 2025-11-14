<script setup>
// const { data } = await useFetch("/api/ninja?name=mario", {
//   method: "post",
//   body: { age: 30 },
// });

const { data } = await useFetch("/api/currency/GBP");
</script>

<template>
  <div>
    <h2>About</h2>
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
      reiciendis ipsum velit deserunt autem sint in eaque temporibus earum sunt?
    </p>
    <p>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis, veritatis
      inventore ipsa unde error voluptatem sint. Ab voluptas aliquam a.
    </p>
    <div>{{ data }}</div>
  </div>
</template>




<style scoped>
</style>