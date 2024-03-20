export default defineNuxtConfig({

  devtools: { enabled: true },

  plugins: [
    '~/plugins/firebase.ts',
    '~/plugins/addToCart.ts',
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'de' // Setzt die Sprache auf Deutsch
      },
      script: [
        {
          src: `https://www.paypal.com/sdk/js?client-id=${process.env.PAYPAL_CLIENT_ID}&currency=EUR`,
          async: true // oder defer: true, je nachdem, was für deine Anwendung am besten geeignet ist

        } // Ersetzen Sie IHR_CLIENT_ID mit Ihrem PayPal Client-ID
      ],
      meta: [
        // Andere Meta-Tags...
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I'
        }
      ],
      // Andere head-Konfigurationen
    },
  },

  modules: [// Andere Module
    '@pinia/nuxt', "@nuxt/image"],

  // Andere Konfigurationen
})