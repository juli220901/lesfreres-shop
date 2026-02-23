<template>
  <div>
    <div style="height: 20px;"></div>
    <div class="container background-color text-page">
      <div v-if="title" class="page-section">
        <h1>{{ title }}</h1>
      </div>

      <slot></slot>

      <div class="footer" v-if="showFooter">
        <p>&copy; {{ currentYear }} Les Freres. Alle Rechte vorbehalten.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

defineProps({
  title: { type: String, default: '' },
  showFooter: { type: Boolean, default: true }
});

const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped lang="scss">
.text-page {
  font-family: 'Helvetica, Arial, sans-serif';

  :deep(h1) {
    text-align: center;
    color: #333;
  }
  
  :deep(h2) {
    color: #000;
    margin-top: 20px;
  }
  
  :deep(p) {
    text-align: justify;
    line-height: 1.6;
    color: #555;
    margin-bottom: 10px;
  }
  
  :deep(a) {
    font-weight: bold;
    color: #007bff;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }

  :deep(.page-section), :deep(.agb-section) {
    margin-bottom: 20px;
  }
}

.footer {
  text-align: center;
  margin-top: 40px;
  font-size: 0.8em;
  color: #888;
}
</style>
