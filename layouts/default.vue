<template>
  <div class="main">

    <div class="mainContainerHeader">
      <div class="directionContainerleft">
        <div class="directionContainer" style="margin-left: 20px;">
          <router-link :to="{ path: '/' }" :class="{ 'active-direction': isActive('/') }">
            <p>Startseite</p>
          </router-link>
        </div>

        <div>
          <p>|</p>
        </div>

        <div class="directionContainer">
          <router-link :to="{ path: '/EditorPage' }" :class="{ 'active-direction': isActive('/EditorPage') }">
            <p>Kette gestalten</p>
          </router-link>
        </div>

        <div>
          <p>|</p>
        </div>

        <div class="directionContainer"> <router-link :to="{ path: '/SavedPage' }"
            :class="{ 'active-direction': isActive('/SavedPage') }">
            <p>Gespeicherte Ketten</p>
          </router-link>
        </div>

        <div>
          <p>|</p>
        </div>

        <div class="directionContainer"> <span v-if="!!activeUser" class="breadcrumb-item" @click="handleSignOut">
            <p :class="{ 'active-direction': isActive('/LogInPage') }">
              Log out</p>
          </span>
          <span v-else>
            <router-link :to="{ path: '/LogInPage' }" :class="{ 'active-direction': isActive('/LogInPage') }">
              <p>Log in</p>
            </router-link>
          </span>
        </div>
      </div>

      <div class="directionContainer" style="display: flex; margin-right: 20px;">
        <router-link :to="{ path: '/ShoppingcartPage' }" :class="{ 'active-direction': isActive('/ShoppingcartPage') }"
          style="display: flex;">
          <p>
            Warenkorb </p>
        </router-link> <span style="margin-left: 10px; text-decoration: none;">
          <p>
            {{
              shoppingcartStore.totalCost.toFixed(2)
            }}€
          </p>
        </span>
      </div>

    </div>


    <div>
      <slot />
    </div>
  </div>
</template>

<script>
import '~/style.scss';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onMounted, ref } from 'vue';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '~/plugins/firebase'



export default {

  data() {
    return {
      crumbs: [
        { path: '/', displayName: 'Startseite' },
        { path: '/EditorPage', displayName: 'Editor' },
        { path: '/SavedPage', displayName: 'Gespeicherte Ketten' },
        // { path: '/register', displayName: 'Registieren' },
        { path: '/LogInPage', displayName: 'Log in' },


        // immer letzter Eintrag!
        { path: '/ShoppingcartPage', displayName: 'Einkaufswagen' }
      ]
    };
  },
  methods: {


    isActive(path) {
      return this.$route.path === path;
    },
  },
  setup() {
    const activeUser = ref(false);
    const shoppingcartStore = useShoppingcartStore();


    const handleSignOut = () => {
      signOut(auth)
        .then(() => {
        });
    };

    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        activeUser.value = user;
      });
    });

    return {
      shoppingcartStore,
      activeUser,
      handleSignOut
    }
  }
};
</script>

<style lang="scss">
@import '~/style.scss';

.active-direction {
  font-weight: bold;
}

.directionContainer {
  width: auto;
  height: auto;
  margin: 5px;
}

.mainContainerHeader {
  border: 1px solid #000;
  border-radius: 4px;
  height: 50px;
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 96%;
  margin-top: 25px;
  background-color: $primary-color;
}


.directionContainerleft {
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 96%;
}
</style>
