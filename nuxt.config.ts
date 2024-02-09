export default defineNuxtConfig({

  devtools: { enabled: true },

  plugins: [
    '~/plugins/firebase.js'
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'de' // Setzt die Sprache auf Deutsch
      },
      script: [
        {
          src: "https://www.paypal.com/sdk/js?client-id=AdVAdpedPw2EHDvsayWmODOEGrBkbl3GT_wPuEKy70ubV2eZTBHXwjvHVNNAqEbIv-ZEUyDp4rYDDR0B&currency=EUR",
          async: true // oder defer: true, je nachdem, was für deine Anwendung am besten geeignet ist

        } // Ersetzen Sie IHR_CLIENT_ID mit Ihrem PayPal Client-ID
      ],
      // Andere head-Konfigurationen
    },
  },

  modules: [// Andere Module
  '@pinia/nuxt', "@nuxt/image"],

  // Andere Konfigurationen
})