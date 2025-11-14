<template>
  <div class="max-w-6xl mx-auto p-6">
    <h1 class="text-3xl font-bold mb-8 text-center">Product Listings</h1>

    <div
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <div
        v-for="(p, index) in visibleProducts"
        :key="p.id"
        class="bg-white rounded-lg shadow-md overflow-hidden"
      >
        <!-- <NuxtLink :to="`/products/${p.id}`">
          <img
            :src="p.image"
            alt="Product Image"
            class="w-full h-48 object-cover"
          />
          <div class="p-4">
            <h2 class="text-xl font-semibold mb-2">{{ p.title }}</h2>
            <p class="text-gray-700 mb-4">{{ p.description }}</p>
            <p class="text-lg font-bold text-blue-600">${{ p.price }}</p>
          </div>
        </NuxtLink> -->
        <ProductCard :product="p" />
      </div>
    </div>

    <button
      @click="loadMore"
      class="mt-6 px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition duration-300"
      v-if="hasMoreProducts"
    >
      Load More
    </button>
  </div>
</template>

<script setup>
import { ref } from "vue";
definePageMeta({
  layout: "products",
});

const { data: products } = await useFetch("https://fakestoreapi.com/products");

useHead({
  title: "Nuxt Dojo | Merch",
  meta: [{ name: "description", content: "Nuxt 3 Merch" }],
});

const visibleCount = ref(4);
const hasMoreProducts = ref(true);

const visibleProducts = computed(() => {
  return products.value.slice(0, visibleCount.value);
});

const loadMore = () => {
  visibleCount.value += 4;
  if (visibleCount.value >= products.value.length) {
    hasMoreProducts.value = false;
  }
};
</script>

<style scoped>
</style>
