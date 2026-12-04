<script setup lang="ts">
import { it } from '@nuxt/ui/locale';

useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk
            ? `${titleChunk} | Smart Volley`
            : 'Smart Volley';
    },
    htmlAttrs: {
        lang: 'it',
    },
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
