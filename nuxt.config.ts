import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  sitemap: {
    xslTips: false,
    xslColumns: [
      { label: 'URL', width: '75%' },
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

          
          src: `https://www.paypal.com/sdk/js?client-id=${process.env.PAYPAL_CLIENT_ID_Live}&currency=EUR`,

          async: true // oder defer: true, je nachdem, was für deine Anwendung am besten geeignet ist

        }, 
      ],
      meta: [
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I, width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
        }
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
    id: process.env.GTAG_ID,
  },
});
