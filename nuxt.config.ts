import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  sitemap: {
    xslTips: false,
    xslColumns: [
      { label: 'URL', width: '75%' },
    ],
    exclude: [
      '/PurchaseSuccesfullPage',
      '/documents/returnForm.pdf',
    ],
  },
  devtools: { enabled: true },
  plugins: [
    '~/plugins/firebase.ts',
    '~/plugins/addToCart.ts',
  ],
  app: {
    head: {

      link: [
        // @ts-ignore
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' }
      ],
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
          name: 'content-security-policy',
          content: `
            default-src 'self'; 
            script-src 'self' https://www.paypal.com https://*.paypal.com 'unsafe-inline'; 
            img-src 'self' https://www.paypalobjects.com https://*.paypal.com; 
            frame-src 'self' https://www.paypal.com https://*.paypal.com; 
            connect-src 'self' https://*.paypal.com https://www.sandbox.paypal.com;
          `,
        },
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
    },
  },
  modules: [
    '@pinia/nuxt',
    '@nuxt/image',
    'nuxt-simple-sitemap',
    'nuxt-gtag',
    '@nuxtjs/device',
  ],
  gtag: {
    id: process.env.GTAG_ID_Live,
  },
  image: {
    domains: ['www.paypalobjects.com'],
  },
});
