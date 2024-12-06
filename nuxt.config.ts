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
        {
          hid: 'csp',
          name: 'content-security-policy',
          content: "default-src 'self'; script-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com 'unsafe-inline'; connect-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; child-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; frame-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com; img-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com data:; style-src 'self' *.paypal.com *.paypalobjects.com *.venmo.com 'unsafe-inline';",
        },
      ],
      link: [
        // @ts-ignore
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' }
      ],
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