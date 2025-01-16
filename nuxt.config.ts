import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  compatibilityDate: '2024-12-17',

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
      meta: [
        {
          hid: 'description', // `hid` sorgt dafür, dass es überschreibbar ist
          name: 'description',
          content: 'Gestalte einzigartige Perlenarmbänder und Schmuckstücke bei Les Freres. Personalisiere deine individuelle Ketten/Armnbänder.',
        },
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I',
        },
        {
          // @ts-ignore
          name: 'p:domain_verify',
          content: '9caa63b49c73cc88d99b3323cc18baa1',
        },
        {
          // @ts-ignore
          name: 'facebook-domain-verification',
          content: 'fqu1136qjmst01y6u16vm7achket9x',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
        },
      ],
      link: [
        // @ts-ignore
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' },
      ],
      script: [
        {
          src: 'https://consent.cookiebot.com/uc.js',
          async: true,
          'data-cbid': 'f4322814-4443-4310-a401-04698ee3f353', // Ersetze mit deiner Cookiebot-ID
          'data-blockingmode': 'auto',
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
});
