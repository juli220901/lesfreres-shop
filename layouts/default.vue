<template>
    <div>
    <div class="breadcrumb">
      <div v-for="(crumb, index) in crumbs" :key="index">
        <span v-if="!isLastItem(index) && !isLoginCrumb(crumb)">
          <router-link :to="generatePath(index)" class="breadcrumb-item">
            {{ crumb.displayName || crumb }} 
          </router-link>
        </span>

        <span v-if="isLoginCrumb(crumb)">
          <router-link :to="generatePath(index)" class="breadcrumb-item">
            {{ crumb.displayName || crumb }} 
          </router-link>
          hh
        </span>
  
        <span v-if="isLastItem(index)" class="last-breadcrumb-item">
          <router-link :to="generatePath(index)" class="breadcrumb-item">
            {{ crumb.displayName || crumb }} 
          </router-link>
          <p>{{ shoppingcartStore.totalCost.toFixed(2) }}€ </p>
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
    setup(){

      const shoppingcartStore = useShoppingcartStore();
      return {
        shoppingcartStore,
  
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
  </style>
  