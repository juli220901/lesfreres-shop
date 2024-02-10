<template>
  <div class="site-container">
    <div class="main">

      <div class="sticky">
        <div class="blockerHeader"></div>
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
            <router-link :to="{ path: '/ShoppingcartPage' }"
              :class="{ 'active-direction': isActive('/ShoppingcartPage') }" style="display: flex;">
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
        <!-- <div class="blockerHeader"></div> -->

      </div>


      <div>
        <slot />
      </div>
    </div>

    <div class="footerContainer">
      <div class="footerItem">
        <router-link :to="{ path: '/AGBsPage' }" :class="{ 'active-direction': isActive('/AGBsPage') }">
          <p>AGBs</p>
        </router-link>
      </div>
      <div>
        <p>|</p>
      </div>
      <div class="footerItem">
        <router-link :to="{ path: '/AboutUsPage' }" :class="{ 'active-direction': isActive('/AboutUsPage') }">
          <p>Über uns</p>
        </router-link>
      </div>
      <div>
        <p>|</p>
      </div>
      <a class="footerItemLogo" href="https://www.instagram.com/naturbilder079/" target="_blank">
        <p style="margin-right: 15px;">Instagram</p>
        <NuxtImg alt="instaIcon" style="width: 22px; height: 22px;" sizes="22 sm:50vw md:22" format="webp"
          src="/images/icons/instaLogo.png" />

      </a>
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

.sticky {
  position: sticky;
  z-index: 1000;
  /* Stellt sicher, dass der Header über anderen Elementen liegt */
  top: 0;
  background-color: $primary-color;

}

.blockerHeader {
  background-color: $main-background-color;
  height: 12px;
}

.mainContainerHeader {

  border: 1px solid #000;
  border-radius: 4px;
  height: 50px;
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 100%;
  background-color: $primary-color;
}


.directionContainerleft {
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 96%;
}

.site-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; // Der übergeordnete Container ist mindestens so groß wie der Viewport
}

.main {
  flex: 1; // Der main Container nimmt den verfügbaren Platz ein
  // Stellen Sie sicher, dass keine zusätzlichen Margins oder Paddings den Footer nach unten drücken
}

.footerContainer {
  width: 100%;
  height: 60px;
  background-color: white;
  border: 2px solid black;
  border-radius: 5px;
  margin-top: 40px;
  margin-bottom: 15px;
  display: flex;
  align-items: center; // Dies zentriert die footerItems vertikal

}

.footerItem {
  height: auto;
  margin-left: 20px;
  margin-right: 20px;

}

.footerItemLogo {
  height: auto;
  margin-left: 20px;
  margin-right: 20px;
  display: flex;
  /* Aktiviert Flexbox */
  align-items: center;
  /* Zentriert die Elemente vertikal */
}
</style>
