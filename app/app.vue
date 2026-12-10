<script setup lang="ts">
import { it } from '@nuxt/ui/locale';

const colorMode = useColorMode();

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk
            ? `${titleChunk} | Smart Volley`
            : 'Smart Volley';
    },
    htmlAttrs: {
        lang: 'it',
    },
    meta: [
        {
            name: 'theme-color',
            content: () => (colorMode.value === 'dark'
                ? '#0f172a'
                : '#ffffff'),
        },
    ],
});
</script>

<template>
    <UApp :locale="it">
        <NuxtPwaManifest />
        <PwaPrompts />
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </UApp>
</template>
