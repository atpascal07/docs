export default defineNuxtConfig({
  modules: ['nuxt-studio', '@nuxt/devtools'],
  extends: ['docus'],
  devServer: {
    host: '0.0.0.0',
    port: 3001,
  },
  devtools: {
    enabled: false,
    disableAuthorization: true,
  },
})   