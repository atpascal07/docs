export default defineNuxtConfig({
  modules: ['nuxt-studio', '@nuxt/devtools'],
  extends: ['docus'],
  css: ['~/assets/css/theme.css'],
  site: {
    name: 'Your Hoster Docs',
    url: 'https://docs.yourhoster.at',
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