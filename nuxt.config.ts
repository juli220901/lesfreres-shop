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
          hid: 'description',
          name: 'description',
          content: 'Gestalte einzigartige Perlenarmbänder und Schmuckstücke bei Les Freres. Personalisiere deine individuelle Ketten/Armbänder.',
        },
        {
          hid: 'google-site-verification',
          name: 'google-site-verification',
          content: 'eAccgXAtMZdUMp36yYYiyI8xGaNRgC74CUk7RyyOg6I',
        },
        {
          name: 'p:domain_verify',
          content: '9caa63b49c73cc88d99b3323cc18baa1',
        },
        {
          name: 'facebook-domain-verification',
          content: 'fqu1136qjmst01y6u16vm7achket9x',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/LogoIcon.ico' },
      ],
      script: [
        {
          src: 'https://consent.cookiebot.com/uc.js',
          async: true,
          'data-cbid': 'f4322814-4443-4310-a401-04698ee3f353',
          'data-blockingmode': 'auto',
        },
        {
          hid: 'gtm-script',
          innerHTML: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id=' + i + dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PCC4VRPS');
          `,
          type: 'text/javascript',
        },
      ],
      noscript: [
        {
          hid: 'gtm-noscript',
          innerHTML: `
            <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PCC4VRPS"
            height="0" width="0" style="display:none;visibility:hidden"></iframe>
          `,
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
