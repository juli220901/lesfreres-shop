<template>
  <!--
  <div class="mobileContainer" v-show="isMobile">
    <div class="mobile">
      <h1>Les Freres</h1>
      <p>Bitte wechseln sie an den Computer oder ein Tablet.</p>
      <p>Die Mobile-Version ist bereits in Arbeit, wir bitten um Ihr Verständnis.</p>
    </div>
  </div>-->


  <div class="site-container" v-show="true">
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
              <router-link :to="`/editor/${dotsStore.length}`" :class="{ 'active-direction': isActive('/editor') }">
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
            </router-link>
            <span style="margin-left: 10px; text-decoration: none;">
              <p>
                {{
                  shoppingcartStore.allCostWithoutShipping.toFixed(2)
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

            <NuxtImg alt="instaIcon" style="width: 35px; height: 35px;" sizes="22 sm:50vw md:22" format="webp"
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


const email = ref('');
const activeUser = ref(false);
const shoppingcartStore = useShoppingcartStore();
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



watch(useDevice(), () => {
}, { deep: true });

router.afterEach((to, from) => {
  // Achte darauf, dass gtag.js bereits geladen ist
  console.log("hier   " + to.path)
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
