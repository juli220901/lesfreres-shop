import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  sitemap: {
    xslTips: false,
    xslColumns: [
      { label: 'URL', width: '75%' },
    ],
    exclude: [
      '/PurchaseSuccesfullPage', // Seite von der Sitemap ausschließen
      '/documents/returnForm.pdf', // PDF von der Sitemap ausschließen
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
        lang: 'de',
      },
      script: [
        {
          src: `https://www.paypal.com/sdk/js?client-id=${process.env.PAYPAL_CLIENT_ID}&currency=EUR`,
          async: true,
        },
      ],
      meta: [
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
        },
      ],
      link: [
        // @ts-ignore
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' }
      ],
    },
  },
  nitro: {
    routeRules: {
      // CSP-Header für Ihre Routen
      '/**': {
        headers: {
          'Content-Security-Policy': `
            default-src 'self';
            script-src 'self' https://www.paypal.com 'unsafe-inline';
            connect-src 'self' https://api.paypal.com;
            img-src 'self' https://www.paypalobjects.com;
            frame-src https://www.paypal.com;
          `,
        },

      },
    },
  },
  modules: [
    '@pinia/nuxt',
    '@nuxt/image',
    'nuxt-simple-sitemap',
    'nuxt-gtag',
    '@nuxtjs/device'
  ],
  gtag: {
    id: process.env.GTAG_ID_Live,
  },
});