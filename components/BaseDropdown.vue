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

<style scoped lang="scss">
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-button {
  background-color: transparent;
  color: #111;
  border: 1px solid #111;
  padding: 10px 16px;
  /* Etwas kompakter */
  font-size: 1rem;
  font-family: inherit;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s ease;
  width: 100%;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  /* Verhindert Überstehen durch Padding */

  &:hover {
    background-color: #111;
    color: #fff;
  }
}

.dropdown-content {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  background-color: #fff;
  min-width: 100%;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  padding: 0;
  margin: 0;
  z-index: 10;
  border: 1px solid #eee;
  overflow: hidden;

  p {
    color: #333;
    padding: 12px 16px;
    margin: 0;
    cursor: pointer;
    transition: background-color 0.2s;
    font-size: 0.95rem;

    &:hover {
      background-color: #f5f5f5;
    }
  }
}
</style>
