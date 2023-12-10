<template>
    <div>
      <h1 class="title">Custom Ketten</h1>
      
      <p>Counter: {{ dots[0] }}</p>

    </div>
  </template>
  
  
  <script>
import { ref, onMounted, computed } from 'vue';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import firebaseFirestore from '~/firebase/init.js';
import { useDotsStore } from '~/stores/dots';


export default {


setup() {
  const storeDots = useDotsStore()


  const dots = computed(() => storeDots.dots)

  return {
    dots
   // counter,
  }
  }
};
</script>

<style>
.title {
  text-align: center;
}
</style>