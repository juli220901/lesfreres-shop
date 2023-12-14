<template>
    <div>
      <h1 class="title">Custom Ketten</h1>
      
<p style="text-align: center;">Hi Joni und Scheidi :)</p>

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