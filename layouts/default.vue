<template>

  <head>
    <meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com 'unsafe-inline'; connect-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; child-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; frame-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; img-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com data:; style-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com 'unsafe-inline'; ">
  </head>

  <div class="mobileContainer" v-if="isMobile">

    <div class="horizontal hamburger">
      <div @click="toggleMobileMenu" class="headerItem1" style="padding: 5px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" fill="currentColor" class="bi bi-list"
          viewBox="0 0 16 16">
          <path fill-rule="evenodd"
            d="M2.5 12.5A.5.5 0 0 1 2 12V11a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-11zm0-5A.5.5 0 0 1 2 7V6a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-11zm0-5A.5.5 0 0 1 2 2V1a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-11z" />
        </svg>
      </div>

      <div style="align-items: center;width: 100%;">
        <router-link :to="{ path: '/ShoppingcartPage' }" :class="{ 'active-direction': isActive('/ShoppingcartPage') }"
          style="display: flex; width: 100%;">
          <div class="headerItem2">
            <p>
              {{
                shoppingcartStore.allCostWithoutShipping.toFixed(2)
              }}€
            </p>
          </div>
          <div class="headerItem3">
            <p style="margin-right: 15px;">Warenkorb</p>
          </div>
        </router-link>
      </div>
    </div>


    <div v-show="showMobileMenu" class="mobileMenu showMenu">
      <router-link :to="{ path: '/' }" :class="{ 'active-direction': isActive('/') }"
        style="width: 100%; text-align: center;">
        <p>Startseite</p>
      </router-link> <router-link :to="{ path: '/product' }" :class="{ 'active-direction': isActive('/product') }"
        style="width: 100%; text-align: center;">
        <p>Produkte</p>
      </router-link>

      <span class="directionContainer">
        <router-link :to="{ path: '/editor' }" :class="{ 'active-direction': isActive('/editor') }"
          style="width: 100%; text-align: center;">
          <p>Kette gestalten</p>
        </router-link>
      </span>
      <router-link :to="{ path: '/SavedPage' }" :class="{ 'active-direction': isActive('/SavedPage') }"
        style="width: 100%; text-align: center;">
        <p>Gespeicherte Ketten</p>
      </router-link>
      <span v-if="!!activeUser" class="breadcrumb-item" @click="handleSignOut">
        <p :class="{ 'active-direction': isActive('/LogInPage') }">
          Log out
        </p>
      </span>
      <span v-else>
        <router-link :to="{ path: '/LogInPage' }" :class="{ 'active-direction': isActive('/LogInPage') }"
          style="width: 100%; text-align: center;">
          <p>Log in</p>
        </router-link>
      </span>
    </div>



    <div>
      <slot /> <!-- Main content area where dynamic content is injected -->
    </div>

    <div class="footerContainerMobileMain">
      <div class="footerContainerMobile">
        <div class="footerContentMobile">
          <div @click="toggleAboutMenu" class="dropdown-header">
            <h4>About</h4>
            <div v-show="showAboutMenu" class="dropdown-contentMobile">
              <router-link :to="{ path: '/AboutUsPage' }" :class="{ 'active-direction': isActive('/AboutUsPage') }"
                class="nospace">
                Über uns
              </router-link>
              <router-link :to="{ path: '/SizePage' }" :class="{ 'active-direction': isActive('/SizePage') }"
                class="nospace">
                Maße
              </router-link>
            </div>
          </div>
          <div @click="toggleServiceMenu" class="dropdown-header">
            <h4>Service</h4>
            <div v-show="showServiceMenu" class="dropdown-contentMobile">
              <router-link :to="{ path: '/SupportPage' }"
                :class="{ 'active-direction': isActive('/SupportPage') }">Support
              </router-link>
              <router-link :to="{ path: '/ReturnsPage' }"
                :class="{ 'active-direction': isActive('/ReturnsPage') }">Returns
              </router-link>
              <router-link :to="{ path: '/ShippingPage' }"
                :class="{ 'active-direction': isActive('/ShippingPage') }">Shipping
              </router-link>
            </div>
          </div>
          <div @click="toggleLegalMenu" class="dropdown-header">
            <h4>Legal</h4>
            <div v-show="showLegalMenu" class="dropdown-contentMobile">
              <router-link :to="{ path: '/AGBsPage' }" :class="{ 'active-direction': isActive('/AGBsPage') }">AGBs
              </router-link> <router-link :to="{ path: '/ImprintPage' }"
                :class="{ 'active-direction': isActive('/ImprintPage') }">Imprint
              </router-link>
              <router-link :to="{ path: '/DSGVOPage' }"
                :class="{ 'active-direction': isActive('/DSGVOPage') }">Datenschutzerklärung
              </router-link>
            </div>
          </div>
        </div>


        <div class="footerContent footerContentMobile2">
          <a href="https://www.instagram.com/lesfreres_official/" target="_blank" class="contentImage">
            <NuxtImg alt="instaIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
              src="/images/icons/instaLogo.png" />
          </a>
          <div style="height: 20px;"></div>
          <a href="https://www.tiktok.com/@lesfreres_official" target="_blank" class="contentImage">
            <NuxtImg alt="tiktokIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
              src="/images/icons/tiktokLogo.jpg" />
          </a>
        </div>
      </div>
      <div class="footerMobileBotton">
        <p>Neswletter für Rabatte und neue Perlen</p>
        <div>
          <form @submit.prevent="submitNewsletter()" class="horizontal submitMobile">

            <input class="inputOnly inputBtn" type="email" placeholder="Email" v-model="email" />
            <button class="buttonInput" type="submit">anmelden</button>
          </form>
        </div>

      </div>
    </div>

  </div>



  <div class="site-container" v-if="!isMobile">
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

            <div v-if="dotsStore.dots.length > 0" class="directionContainer">
              <router-link :to="`/editor`" :class="{ 'active-direction': isActive('/editor') }">
                <p>Kette gestalten</p>
              </router-link>
            </div>
            <div v-else class="directionContainer">
              <router-link :to="{ path: '/editor' }" :class="{ 'active-direction': isActive('/editor') }">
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

              <span style="margin-left: 10px; text-decoration: none;">
                <p>
                  {{
                    shoppingcartStore.allCostWithoutShipping.toFixed(2)
                  }}€
                </p>
              </span>
            </router-link>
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


      <div class="footerContainer2 vertikal">
        <div class="footerContent">
          <p>Neswletter für Rabatte und neue Perlen</p>
          <form @submit.prevent="submitNewsletter()" class="horizontal">

            <input class="inputOnly inputBtn" type="email" placeholder="Email" v-model="email" />
            <button class="buttonInput" type="submit">anmelden</button>
          </form>
        </div>
      </div>


      <div class="footerContainer2 vertikal">
        <div class="footerContent">
          <a href="https://www.instagram.com/naturbilder079/" target="_blank" class="contentImage">
            <NuxtImg alt="instaIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
              src="/images/icons/instaLogo.png" />
          </a>

          <div style="height: 20px;"></div>
          <a href="https://www.tiktok.com/@lesfreres_official" target="_blank" class="contentImage">

            <NuxtImg alt="tiktokIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
              src="/images/icons/tiktokLogo.jpg" />
          </a>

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
import { collection, query, where, getDocs, addDoc, updateDoc } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';

import { onBeforeMount } from 'vue';

const shoppingcartStore = useShoppingcartStore();

onBeforeMount(() => {
  shoppingcartStore.initializeCart();
});

const email = ref('');
const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();
const router = useRouter();
const { isMobile } = useDevice();
const dotsStore = useDotsStore();

const isActive = (path) => {
  // Spezielle Behandlung für die Startseite
  if (path === '/') {
    return router.currentRoute.value.path === '/';
  }
  // Allgemeine Behandlung für andere Pfade
  return router.currentRoute.value.path.startsWith(path);
};

const showLegalMenu = ref(false);
const showServiceMenu = ref(false);
const showAboutMenu = ref(false);

const toggleLegalMenu = () => {
  showLegalMenu.value = !showLegalMenu.value;

  showAboutMenu.value = false;
  showServiceMenu.value = false;
};

const toggleServiceMenu = () => {
  showServiceMenu.value = !showServiceMenu.value;

  showAboutMenu.value = false;
  showLegalMenu.value = false;
};

const toggleAboutMenu = () => {
  showAboutMenu.value = !showAboutMenu.value;

  showServiceMenu.value = false;
  showLegalMenu.value = false;
};


const submitNewsletter = async () => {
  const emailValue = email.value; // Stelle sicher, dass `email` korrekt aus deinem Formular bezogen wird
  if (!emailValue) {
    console.log('Keine E-Mail angegeben.');
    return; // Beende die Funktion, falls keine E-Mail angegeben wurde
  }

  const newsletterRef = collection($firebaseFirestore, 'newsletter');
  const q = query(newsletterRef, where('email', '==', emailValue));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    // E-Mail existiert bereits in der Collection
    const docRef = querySnapshot.docs[0]; // Nehme das erste Dokument (sollte nur eines sein)
    const docData = docRef.data();
    if (docData.allowed === "yes") {
    }
    else {
    }
    console.log(`E-Mail existiert bereits. Allowed: ${docData.allowed}`);
  } else {
    // E-Mail existiert nicht, füge sie hinzu und setze `allowed` auf "yes"
    const docRef = await addDoc(newsletterRef, {
      email: emailValue,
      allowed: "yes"
    });
    await updateDoc(docRef, { id: docRef.id });

    console.log(`E-Mail ${emailValue} erfolgreich zum Newsletter hinzugefügt und als erlaubt markiert.`);
  }
  email.value = "";
};

const showMobileMenu = ref(false);

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value;
};

// Optionally, add a close function when clicking outside the menu
const closeMenu = (event) => {
  if (event.target.classList.contains('mobileMenu') || !event.target.closest('.hamburger')) {
    showMobileMenu.value = false;
  }
};

onMounted(() => {
  window.addEventListener('click', closeMenu);
});

onUnmounted(() => {
  window.removeEventListener('click', closeMenu);
});

watch(useDevice(), () => {
}, { deep: true });

router.afterEach((to, from) => {
  // Achte darauf, dass gtag.js bereits geladen ist
  gtag('config', process.env['GTAG_ID_Live'], { page_path: to.path });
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

.sticky {
  position: sticky;
  z-index: 1000;
  /* Stellt sicher, dass der Header über anderen Elementen liegt */
  top: 0;
  //background-color: $primary-color;

}



.mobileMenu {
  display: none;
  position: fixed; // This will make it stick to the top of the screen
  top: 40px; // Position below the hamburger menu
  left: 0;
  margin-top: 10px;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.98);
  z-index: 1100;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease-in-out;
  transform: translateY(-100%); // Initially hide the menu offscreen
}

.showMenu {
  transform: translateY(0); // Show menu
}


@media (max-width: 768px) {
  .hamburger {
    display: block; // Show only on mobile
  }

  .mobileMenu {
    display: flex; // Flex to make it a column layout
  }
}

.router-link-active {
  color: #4A90E2; // Highlight the active page link
  font-weight: bold;
}

.router-link {
  padding: 10px 20px;
  text-decoration: none;
  color: #333;
  display: block; // Full-width clickable area
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #f0f0f0;
  }
}




.nospace {
  white-space: nowrap;

  /* Verhindert den Zeilenumbruch */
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
  width: 10%;
  margin-left: 6%;
  margin-right: 6%;

}



.footerContent {
  display: flex;
  /* Aktiviert Flexbox */
  flex-direction: column;
  /* Legt die Hauptachse vertikal */


  &.logos {
    justify-content: center;
  }


}

.vertikal {
  display: flex;
  align-items: center;
  /* Vertikales Zentrieren */
  justify-content: center;
}

.buttonInput {
  border-top-left-radius: 0px;
  border-bottom-left-radius: 0px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}

.inputBtn {
  border-top: 2px solid #000;
  border-left: 2px solid #000;
  border-bottom: 2px solid #000;
  border-right: none;
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.footerContainerMobile {

  display: flex;
  //padding: 20px;
  width: 100%;
  /* Aktiviert Flexbox */
  flex-direction: row;

}

.footerContainerMobileMain {
  margin-top: 50px;
  display: flex;
  //padding: 20px;
  width: 100%;
  /* Aktiviert Flexbox */
  flex-direction: column;
  /* Legt die Hauptachse horizontal */
  border: 1px solid #000;
  border-radius: 4px;
  margin-bottom: 5px;
  background-color: white;
}

.footerContainer1 {
  margin-top: 50px;
  display: flex;
  width: 100%;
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


.main {
  flex: 1; // Der main Container nimmt den verfügbaren Platz ein
  // Stellen Sie sicher, dass keine zusätzlichen Margins oder Paddings den Footer nach unten drücken
}


.mobileContainer {
  padding-top: 60px; // Adjust this value based on the actual height of your fixed header
  background-color: transparent;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh; // This ensures that the container takes at least the height of the viewport
  width: 100%;
}

.site-container,
.mobileContainer {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.footerContentMobile {
  width: 70%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 10px;
}

.footerContentMobile2 {
  margin: 10px;
  justify-content: center;

}

.dropdown-contentMobile {
  display: flex;
  flex-direction: column;
  justify-content: left;
}

h4 {
  margin: 10px;
}

.footerMobileBotton {
  text-align: center;
  align-items: center;
  margin-bottom: 10px;
}

.submitMobile {
  width: 100%;
  display: flex;
  justify-content: center;
}

//Header Mobile ////////////////////////////////////////////


.headerItem1,
.headerItem2,
.headerItem3 {
  display: flex;
  align-items: center;
  /* Zentriert die Kinder vertikal */
  justify-content: center;
  /* Zentriert die Kinder horizontal */
  height: 30px;
}


.headerItem2 {
  margin-left: 30%;
}

.headerItem3 {
  margin-left: 20px;
}


.hamburger {
  position: fixed;
  /* This will make it stick to the top of the screen */
  top: 0;
  /* Align it to the top */
  left: 0;
  /* Align it to the left */
  width: 100%;
  /* Make sure it spans the full width of the screen */
  background-color: #fff;
  /* Optional: Change to match your design needs */
  z-index: 1101;
  /* Make sure it stays on top of other content */
  display: flex;
  //justify-content: space-between;
  /* Verteilt die Elemente gleichmäßig im Container */
  align-items: center;
  /* Zentriert die Elemente vertikal */
  padding: 10px 0;
  /* Add some padding for visual aesthetics */
  border-bottom: 1px solid #ccc;
  /* Optional: Adds a subtle separator */
}
</style>