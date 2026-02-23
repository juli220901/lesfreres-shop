<template>
  <div class="loading-container">
    <div class="spinner"></div>
    <p v-if="text">{{ text }}</p>
    <slot></slot>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, default: 'Wird geladen...' }
});
</script>

<style scoped>
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
}

.spinner {
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
