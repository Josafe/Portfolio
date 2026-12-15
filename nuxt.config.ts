export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  experimental: { viewTransition: true },
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  // main.css already contains the @tailwind directives: register it so the module
  // does not inject a second copy of Tailwind's styles.
  tailwindcss: { cssPath: '~/assets/css/main.css' },
  components: ['~/components'],
  app: {
    head: {
      title: 'Josafe · Full Stack Developer · AI & Big Data',
      htmlAttrs: { lang: 'ca' },
      meta: [
        {
          name: 'description',
          content:
            'Portfolio professional de Josafe amb projectes full stack, d\'IA i de Big Data.'
        }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },
  runtimeConfig: {
    githubToken: process.env.GITHUB_TOKEN,
    public: {
      siteUrl: 'https://www.josafe.dev',
      githubUser: 'Josafe'
    }
  },
  i18n: {
    locales: [
      { code: 'ca', iso: 'ca-ES', name: 'Català', file: 'ca.json' },
      { code: 'es', iso: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'ca',
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: './locales',
    detectBrowserLanguage: false
  },
  nitro: {
    preset: 'static',
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/', '/es', '/en']
    }
  }
})
