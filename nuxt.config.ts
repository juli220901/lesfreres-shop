import { defineNuxtConfig } from 'nuxt/config';

// Determine if we are in production or development
const isDev = process.env.NODE_ENV !== 'production';

export default defineNuxtConfig({
  compatibilityDate: '2024-12-17',

  runtimeConfig: {
    public: {
      stripePublicKey: process.env.STRIPE_PUBLIC_KEY || 'pk_live_51QSziuRxbxOapuxic9gwFjyXEXwaIWZDutXDoWZ6jeVAOZlnEpycJnGDDm5VKs3OlN74Qfmu7kFVqyEIiD3xvPqV005kLXOZSF',
      apiBaseUrl: process.env.API_BASE_URL || 'https://9jl6mbbgjk.execute-api.eu-north-1.amazonaws.com',
      apiStage: process.env.API_STAGE || 'prod',
    }
  },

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
    '~/plugins/catalog.client.ts',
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
          content: 'KFZ02pSAW5MUzqmd6fzK3C0Bs98EC7KD0oHKXw1piOQ',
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
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      script: [
        // Load Cookiebot only in production to prevent TypeError blocks in localhost Nuxt SSR
        ...(isDev ? [] : [{
          src: 'https://consent.cookiebot.com/uc.js',
          async: true,
          'data-cbid': 'f4322814-4443-4310-a401-04698ee3f353',
          'data-blockingmode': 'auto',
        }]),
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
    '@nuxtjs/device',
  ],

});
