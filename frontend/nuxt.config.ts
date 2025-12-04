// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-12-04',
    devtools: {enabled: true},
    devServer: {
        port: 3000,
        host: '127.0.0.1'
    },
    modules: ['@nuxtjs/tailwindcss'],
    css: ['~/assets/css/main.css'],
    typescript: {
        strict: false
    },
    runtimeConfig: {
        public: {
            apiBase: process.env.API_BASE || 'http://localhost:3002'
        }
    }
})
