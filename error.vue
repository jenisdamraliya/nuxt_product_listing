<template>
  <div
    class="flex flex-col items-center justify-center min-h-screen bg-green-50"
  >
    <!-- Error Card -->
    <div class="bg-green-200 p-10 rounded-lg shadow-lg max-w-md text-center">
      <!-- Error Icon -->
      <div class="mb-6">
        <img
          src="https://cdn-icons-png.flaticon.com/512/580/580185.png"
          alt="Error Icon"
          class="w-24 h-24 mx-auto"
        />
      </div>

      <!-- Status Code -->
      <p class="text-8xl font-bold text-red-500">{{ error.statusCode }}</p>

      <!-- Error Title -->
      <p class="text-5xl font-bold mt-5 text-gray-800">Ooops...</p>

      <!-- Error Message -->
      <p class="mt-4 text-gray-700 text-lg">{{ error.statusMessage }}</p>

      <!-- Go Home Button -->
      <button
        class="mt-8 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300 ease-in-out shadow-lg"
        @click="handleClearError"
      >
        Go Home
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps(["error"]);

// Redirects to the home page when clicking "Go Home"
const handleClearError = () => {
  clearError({ redirect: "/" }); // Replace `clearError` with the actual method to clear the error.
};
</script>

<style scoped>
/* Scoped styles for any custom adjustments */
</style>
