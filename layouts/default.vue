<template>
  <div class="mobileContainer" v-show="isMobile">
    <div class="mobile">
      <h1>Les Freres</h1>
      <p>Bitte wechseln sie an den Computer oder ein Tablet.</p>
      <p>Die Mobile-Version ist bereits in Arbeit, wir bitten um Ihr Verständnis.</p>
    </div>
  </div>


  <div class="site-container" v-show="!isMobile">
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
              <router-link :to="{ path: '/product' }" :class="{ 'active-direction': isActive('/product') }">
                <p>Produkte</p>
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

            <div class="directionContainer">
              <router-link :to="{ path: '/SavedPage' }" :class="{ 'active-direction': isActive('/SavedPage') }">
                <p>Gespeicherte Ketten</p>
              </router-link>
            </div>

            <div>
              <p>|</p>
            </div>

            <div class="directionContainer">
              <span v-if="!!activeUser" class="breadcrumb-item" @click="handleSignOut">
                <p :class="{ 'active-direction': isActive('/LogInPage') }">
                  Log out
                </p>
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
              <p>Warenkorb</p>
            </router-link>
            <span style="margin-left: 10px; text-decoration: none;">
              <p>
                {{
    shoppingcartStore.totalCost.toFixed(2)
  }}€
              </p>
            </span>
          </div>
        </div>
      </div>


      <div>
        <slot />

      </div>
    </div>



    <div class="footerContainer1">
      <div class="footerContainer2">
        <div class="footerContent">
          <h3>Legal</h3>
          <div class="linkContainer"> <router-link :to="{ path: '/DSGVOPage' }"
              :class="{ 'active-direction': isActive('/DSGVOPage') }">Datenschutzerklärung
            </router-link>
          </div>
          <div class="linkContainer"> <router-link :to="{ path: '/AGBsPage' }"
              :class="{ 'active-direction': isActive('/AGBsPage') }">AGBs
            </router-link>
          </div>
        </div>
        <div class="linkContainer"> <router-link :to="{ path: '/ImprintPage' }"
            :class="{ 'active-direction': isActive('/ImprintPage') }">Imprint
          </router-link>
        </div>
      </div>
      <div class="footerContainer2">
        <div class="footerContent">
          <h3>Service</h3>
          <div class="linkContainer"> <router-link :to="{ path: '/SupportPage' }"
              :class="{ 'active-direction': isActive('/SupportPage') }">Support
            </router-link>
          </div>
          <div class="linkContainer"> <router-link :to="{ path: '/ReturnsPage' }"
              :class="{ 'active-direction': isActive('/ReturnsPage') }">Returns
            </router-link>
          </div>
          <div class="linkContainer"> <router-link :to="{ path: '/ShippingPage' }"
              :class="{ 'active-direction': isActive('/ShippingPage') }">Shipping
            </router-link>
          </div>
        </div>
      </div>
      <div class="footerContainer2">
        <div class="footerContent">
          <h3>About</h3>
          <div class="linkContainer"> <router-link :to="{ path: '/AboutUsPage' }"
              :class="{ 'active-direction': isActive('/AboutUsPage') }" class="nospace">
              Über uns
            </router-link>
          </div>
          <div class="linkContainer"> <router-link :to="{ path: '/SizePage' }"
              :class="{ 'active-direction': isActive('/SizePage') }" class="nospace">
              Maße
            </router-link>
          </div>
        </div>
      </div>
      <div class="footerContainer2Icon">
        <a href="https://www.instagram.com/naturbilder079/" target="_blank" class="contentImage">
          <NuxtImg alt="instaIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
            src="/images/icons/instaLogo.png" />
        </a>
        <div style="height: 20px;"></div>
        <a href="https://www.tiktok.com/" target="_blank" class="contentImage">

          <NuxtImg alt="instaIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
            src="/images/icons/tiktokLogo.jpg" />
        </a>
        <div class="footerContent">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import '~/style.scss';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onMounted, ref } from 'vue';
import { onAuthStateChanged, signOut } from 'firebase/auth';



const activeUser = ref(false);
const shoppingcartStore = useShoppingcartStore();
const { $auth } = useNuxtApp();
const router = useRouter();
const { isMobile } = useDevice();

const isActive = (path) => router.currentRoute.value.path === path;


watch(useDevice(), () => {
  console.log("test")
}, { deep: true });

router.afterEach((to, from) => {
  // Achte darauf, dass gtag.js bereits geladen ist
  gtag('config', process.env['GTAG_ID'], { page_path: to.path });
});

const handleSignOut = () => {
  signOut($auth)
    .then(() => { });
};

onMounted(() => {
  onAuthStateChanged($auth, (user) => {
    activeUser.value = !!user;
  });
});
</script>


<style lang="scss">
@import '~/style.scss';

.nospace {
  white-space: nowrap;

  /* Verhindert den Zeilenumbruch */
}


.footerContainer2Icon {
  width: 40%;
  margin-left: 10%;
  margin-right: 10%;
  display: flex;
  /* Flex-Container aktivieren */
  flex-direction: column;
  /* Setzt die Hauptachse auf vertikal */
  justify-content: center;
}

.contentImage {
  display: flex;
  /* Aktiviert Flexbox */
  flex-direction: row;
  /* Legt die Hauptachse horizontal */
}

.linkContainer {
  margin-bottom: 10px;
}

.footerContainer2 {
  width: 20%;
  margin-left: 10%;
  margin-right: 10%;
}

.footerContent {
  display: flex;
  /* Aktiviert Flexbox */
  flex-direction: column;
  /* Legt die Hauptachse vertikal */
}


.footerContainer1 {
  margin-top: 50px;
  display: flex;
  /* Aktiviert Flexbox */
  flex-direction: row;
  /* Legt die Hauptachse horizontal */
  border: 1px solid #000;
  border-radius: 4px;
  margin-bottom: 5px;
  background-color: white;
}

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

.footerItemLogo {
  margin-right: 20px;
  display: flex;
  /* Aktiviert Flexbox */
  align-items: center;
  /* Zentriert die Elemente vertikal */
}

.mobile {
  text-align: center;
  border: 1px solid #000;
  border-radius: 4px;
  background-color: $primary-color;
  width: 80%;
  margin-top: 60%;
  padding: 6px;
}

.mobileContainer {
  display: flex;
  justify-content: center;


}
</style>
