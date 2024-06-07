export default defineNuxtConfig({


  sitemap: {
    xslTips: false,

    xslColumns: [
      // URL column must always be set, no value needed
      { label: 'URL', width: '75%' },
      //{ label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
    ],
  },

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
          src: `https://www.paypal.com/sdk/js?client-id=${process.env.PAYPAL_CLIENT_ID_Live}&currency=EUR`,

          async: true // oder defer: true, je nachdem, was für deine Anwendung am besten geeignet ist

        } // Ersetzen Sie IHR_CLIENT_ID mit Ihrem PayPal Client-ID
      ],
      meta: [
        // Andere Meta-Tags...
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I, width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' }
      ],
      // Andere head-Konfigurationen
    },
  },

  modules: [// Andere Module
    '@pinia/nuxt', "@nuxt/image", 'nuxt-simple-sitemap', 'nuxt-gtag', '@nuxtjs/device'],

  gtag: {
    id: process.env['GTAG_ID']
  },

  // Andere Konfigurationen
})