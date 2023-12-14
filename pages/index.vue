<template>
    <div>
      <h1 class="title">Custom Ketten</h1>
      
      <button @click="updateDots">Update Dots</button>
      <p>Parameter received: {{ $route.params.parameter }}</p>

    </div>
  </template>
  
  
  <script>
import { ref, onMounted, computed } from 'vue';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import firebaseFirestore from '~/firebase/init.js';
import { useDotsStore } from '~/stores/dots';


export default {
  setup() {
    const dotsStore = useDotsStore();

    const updateDots = () => {
      console.log("test");
      //const newArray = ["newItem1", "newItem2", "newItem3"];
     // dotsStore.setDots(newArray);
    };

    return {
      dotsStore,
      updateDots,
    };
  },
};
</script>

<style>
.title {
  text-align: center;
}
</style>