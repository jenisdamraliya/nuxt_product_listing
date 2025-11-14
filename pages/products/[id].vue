<template>
  <div class="container mx-auto p-8">
    <Head>
      <Title>Nuxt Dojo || {{ product.title }}</Title>
      <Meta name="description" :content="product.description"></Meta>
    </Head>
    <!-- Page title -->
    <h1 class="text-4xl font-bold text-center mb-8">Product Details</h1>

    <!-- Product Details Grid -->
    <div
      class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white shadow-lg p-6 rounded-lg"
    >
      <!-- Product Image -->
      <div class="flex justify-center">
        <img
          :src="product.image"
          alt="Product Image"
          class="w-64 h-64 object-contain rounded-lg shadow-md"
        />
      </div>

      <!-- Product Info -->
      <div>
        <h2 class="text-2xl font-bold mb-4">{{ product.title }}</h2>
        <p class="text-xl text-gray-600 mb-4">
          Price:
          <span class="text-green-600 font-semibold">${{ product.price }}</span>
        </p>
        <p class="text-gray-700 mb-6">{{ product.description }}</p>

        <!-- Button or Link to Buy or Add to Cart -->
        <button
          class="bg-blue-600 text-white py-2 px-4 rounded-lg shadow hover:bg-blue-700 transition duration-300"
        >
          <i class="material-icons">add_shoping_cart</i>
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";

const { id } = useRoute().params;
const uri = "https://fakestoreapi.com/products/" + id;

const { data: product } = await useFetch(uri, { key: id });

if (!product.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product Not Found",
    fatal: true,
  });
}

definePageMeta({
  layout: "products",
});
</script>

<style scoped>
</style>
