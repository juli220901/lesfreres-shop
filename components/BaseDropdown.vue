<template>
  <div class="dropdown" ref="dropdownRef">
    <button class="dropdown-button" type="button" @click="toggleDropdown" :style="buttonStyle">
      <slot name="label">{{ label }}</slot>
    </button>
    <div class="dropdown-content" v-if="isOpen" :style="{ zIndex: zIndex }">
      <p v-for="(option, index) in options" :key="index" @click="selectOption(option)">
        <slot name="option" :option="option">{{ option.label || option }}</slot>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  label: { type: String, default: '' },
  options: { type: Array, required: true },
  zIndex: { type: Number, default: 10 },
  buttonStyle: { type: Object, default: () => ({}) }
});

const emit = defineEmits(['select']);

const dropdownRef = ref(null);
const isOpen = ref(false);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const selectOption = (option) => {
  isOpen.value = false;
  emit('select', option);
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>
