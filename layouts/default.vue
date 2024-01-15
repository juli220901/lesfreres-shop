<template>
  <div>
    <div class="breadcrumb">
      <div v-for="(crumb, index) in crumbs" :key="index">
        <span v-if="!isLastItem(index) && !isLoginCrumb(crumb)">
          <router-link :to="generatePath(index)" :class="{ 'breadcrumb-item': true, 'active-crumb': isActiveCrumb(crumb) }">
            {{ crumb.displayName || crumb }}
          </router-link>
        </span>

        <span v-if="isLoginCrumb(crumb)">
          <span v-if="!!activeUser" class="breadcrumb-item" @click="handleSignOut">
            Log out
          </span>
          <span v-else>
            <router-link :to="generatePath(index)" class="breadcrumb-item">
              {{ crumb.displayName || crumb }}
            </router-link>
          </span>

        </span>

        <span v-if="isLastItem(index)" class="last-breadcrumb-item">
          <router-link :to="generatePath(index)" class="breadcrumb-item">
            {{ crumb.displayName || crumb }}
          </router-link>
          <p>{{ shoppingcartStore.totalCost }}€ </p>
        </span>

        <span v-if="!isLastItem(index)">|</span>
      </div>

    </div>
    <div>
      <slot />
    </div>
  </div>
</template>

<script>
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

    isActiveCrumb(crumb) {
      return this.$route.path === crumb.path;
    },
    generatePath(index) {
      return {
        path: this.crumbs[index].path || this.crumbs.slice(0, index + 1).join(''),
      };
    },
    isLastItem(index) {
      return index === this.crumbs.length - 1;
    },
    isLoginCrumb(crumb) {
      return crumb.displayName === 'Log in';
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

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #333;
  border: 1px solid #000;
  padding: 8px;
  border-radius: 4px;
  margin-right: 20px;
  margin-left: 20px;
}

.breadcrumb-item {
  text-decoration: none;
  color: #333;
  margin-right: 8px;
  margin-left: 8px;
}

.breadcrumb-item:hover {
  text-decoration: underline;
}

.last-breadcrumb-item {
  display: flex;
  align-items: center;
}

.active-crumb {
  text-decoration: underline;
}
</style>
