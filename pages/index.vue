<template>
  <div>
    <h1 class="title">Custom Ketten</h1>
    <p style="text-align: center;">Hi Joni und Scheidi :)</p>
    <h2 style="text-align: center;">Lukas10</h2>

  </div>
</template>

<script>
import { onMounted, ref } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '~/plugins/firebase';

export default {
  setup() {
    const activeUser = ref(false);

    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        activeUser.value = user;
      });
    });

    return {
      activeUser
    };
  },
};
</script>


<style>
.title {
  text-align: center;
}
</style>
