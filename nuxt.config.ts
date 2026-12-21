export default defineNuxtConfig({
  modules: ['nuxt-studio', '@nuxt/devtools'],
  extends: ['docus'],
  css: ['~/assets/css/main.css'],
  site: {
    name: 'Your Hoster Docs',
  },
  devServer: {
    host: '0.0.0.0',
    port: 3001,
    allowedHosts: true,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
  devtools: {
    enabled: false,
    disableAuthorization: true,
  },
})   