import env from './lib/env';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {
        enabled: true,
    },
    modules: [
        '@nuxt/eslint',
        '@nuxt/image',
        '@nuxt/ui',
        '@pinia/nuxt',
        'nuxt-csurf',
        '@vite-pwa/nuxt',
    ],
    app: {
        head: {
            link: [
                { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
                { rel: 'apple-touch-icon', href: '/apple-touch-icon-180x180.png' },
            ],
        },
    },
    eslint: {
        config: {
            standalone: false,
        },
    },
    css: ['~/assets/css/main.css'],
    typescript: {
        typeCheck: true,
        tsConfig: {
            compilerOptions: {
                types: ['google.maps'],
            },
        },
    },
    vite: {
        optimizeDeps: {
            include: [
                '@internationalized/date',
                '@tanstack/vue-table',
                '@vue/devtools-core',
                '@vue/devtools-kit',
                '@vueuse/core',
                'better-auth/client/plugins',
                'better-auth/vue',
                'drizzle-orm',
                'drizzle-orm/pg-core',
                'drizzle-zod',
                'zod',
            ],
        },
    },
    routeRules: {
        '/dashboard/**': {
            appLayout: 'dashboard',
        },
    },
    runtimeConfig: {
        public: {
            googleMapsApiKey: env.GOOGLE_MAPS_API_KEY,
        },
    },
    pwa: {
        registerType: 'prompt',
        manifest: {
            name: 'Smart Volley',
            short_name: 'Smart Volley',
            description: 'Piattaforma di gestione per l\'associazione sportiva Vis et Virtus',
            theme_color: '#ffffff',
            background_color: '#ffffff',
            display: 'standalone',
            orientation: 'portrait',
            start_url: '/',
            scope: '/',
            icons: [
                {
                    src: '/pwa-64x64.png',
                    sizes: '64x64',
                    type: 'image/png',
                },
                {
                    src: '/pwa-192x192.png',
                    sizes: '192x192',
                    type: 'image/png',
                },
                {
                    src: '/pwa-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                },
                {
                    src: '/maskable-icon-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                },
            ],
        },
        client: {
            installPrompt: true,
        },
        devOptions: {
            enabled: true,
        },
    },
});
