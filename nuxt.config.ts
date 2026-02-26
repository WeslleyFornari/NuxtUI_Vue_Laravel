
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
  nitro: {
    routeRules: {
      // Isso cria um túnel: o Nuxt (:3000) busca a foto no Laravel (:8000) 
      // e entrega para o navegador como se fosse dele. Adeus CORS!
      '/storage/**': { proxy: 'http://localhost:8000/storage/**' }
    }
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
          //  src: 'https://unpkg.com/vue-advanced-cropper@^2.0.0/dist/index.umd.js',
          defer: true
        }
      ],
      link: [
        { 
          rel: 'stylesheet', 
          // href: 'https://unpkg.com/vue-advanced-cropper@^2.0.0/dist/style.css' 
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