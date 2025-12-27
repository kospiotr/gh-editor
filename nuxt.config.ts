// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  modules: ['@sidebase/nuxt-auth'],
  auth: {
    provider: {
      type: 'authjs'
    },
    // Ensure we define the baseURL if needed, but usually it defaults to /api/auth
    // To be safe and help debugging, we can set globalAppMiddleware to true if we want it everywhere
    // but the user has already added it to specific pages.
  },
  runtimeConfig: {
    public: {
      // Potentially useful for client-side redirection checks
    },
    authSecret: process.env.NUXT_AUTH_SECRET,
    githubClientId: process.env.NUXT_GITHUB_CLIENT_ID,
    githubClientSecret: process.env.NUXT_GITHUB_CLIENT_SECRET
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
