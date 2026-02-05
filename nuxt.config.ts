// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // Use app directory structure
  srcDir: 'app',

  // Explicitly configure directories
  dir: {
    public: '../public'  // Relative to srcDir
  },

  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxtjs/google-fonts',
  ],

  // Components configuration
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  // Tailwind CSS configuration
  tailwindcss: {
    cssPath: ['~/assets/css/main.css', '~/assets/css/terminal.css'],
    configPath: 'tailwind.config.ts',
  },

  // Google Fonts configuration
  googleFonts: {
    families: {
      'Space+Grotesk': [400, 500, 600, 700],
      'JetBrains+Mono': [400, 500],
      'Silkscreen': [400, 700],
    },
    display: 'swap',
    preload: true,
  },

  // Static site generation for GitHub Pages
  ssr: true,
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  // App configuration
  app: {
    baseURL: process.env.GITHUB_ACTIONS ? '/emmanuel-j-koh-website/' : '/',
    head: {
      title: "Emmanuel's Portfolio",
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'AI/ML Engineer & Data Enthusiast - Interactive terminal portfolio of Emmanuel Justin Koh' },
        { name: 'theme-color', content: '#0D1117' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: (process.env.GITHUB_ACTIONS ? '/emmanuel-j-koh-website' : '') + '/favicon.ico' },
      ],
    },
  },

  compatibilityDate: '2024-12-01',
})
