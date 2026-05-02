// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxtjs/seo',
  ],

  css: ['~/assets/css/main.css'],

  site: {
    url: process.env.NUXT_SITE_URL || 'https://handpansbrisbane.com.au',
    name: 'Handpans Brisbane',
    description: 'Discover handcrafted handpans in Brisbane, Australia. Premium quality steel instruments with expert guidance.',
    defaultLocale: 'en-AU',
  },

  routeRules: {
    '/**': { prerender: true },
  },
  devServer: {                                                                                                          port: 3001 // or whatever port you want
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en-AU' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Inter', provider: 'google', weights: [300, 400, 500, 600] },
    ],
  },

  image: {
    quality: 80,
    format: ['webp', 'avif'],
  },

  ogImage: {
    enabled: false,
  },

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },
})
