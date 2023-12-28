<template>
  <div>
    <h1 class="title">Custom Ketten</h1>
    <h2 style="text-align: center;">Beispiel text</h2>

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
