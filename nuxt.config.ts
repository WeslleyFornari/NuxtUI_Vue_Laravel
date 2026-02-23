
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/icon',
    // '@nuxtjs/google-fonts',
    '@nuxtjs/color-mode',
    '@pinia/nuxt',
  ],

  srcDir: 'app/',

  colorMode: {
    preference: 'dark',
    fallback: 'light',
    classSuffix: '', // Importante para Tailwind v4
  },

  // googleFonts: {
  //   families: {
  //     'Kode Mono': true,
  //     'Roboto': true,
  //   },
  //   download: true,
  //   inject: true
  // },

  devtools: { enabled: true },

  typescript: {
    strict: true,
    // Cuidado: typeCheck: true pode deixar o dev server lento em projetos grandes
    typeCheck: false
  },

  css: ['~/assets/css/main.css'],

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  app: {
    head: {
      script: [
        {
          // src: 'https://cdn.jsdelivr.net/npm/sweetalert2@11',
          defer: true
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:8000/api'
    }
  },
  imports: {
    dirs: [
      '../stores' // Indica para o Nuxt subir um nível (sair de /app) e achar a /stores
    ]
  },
  routeRules:{
    '/users':{ssr:false}
  },
  compatibilityDate: '2026-02-10'
})