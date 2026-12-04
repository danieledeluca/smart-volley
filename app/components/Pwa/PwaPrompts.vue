<script setup lang="ts">
const { $pwa } = useNuxtApp();
const toast = useToast();

watch(
    () => $pwa?.showInstallPrompt,
    (show) => {
        if (!show) {
            return;
        }

        toast.add({
            id: 'pwa-install',
            title: $t('pwa.install.title'),
            description: $t('pwa.install.description'),
            icon: 'i-lucide-download',
            duration: 0,
            actions: [
                {
                    label: $t('pwa.install.action.install'),
                    loadingAuto: true,
                    onClick: async () => {
                        await $pwa?.install();
                    },
                },
                {
                    label: $t('pwa.install.action.cancel'),
                    variant: 'outline',
                    color: 'neutral',
                    onClick: () => {
                        $pwa?.cancelInstall();
                    },
                },
            ],
        });
    },
    { immediate: true },
);

watch(
    () => $pwa?.needRefresh,
    (need) => {
        if (!need) {
            return;
        }

        toast.add({
            id: 'pwa-refresh',
            title: $t('pwa.update.title'),
            description: $t('pwa.update.description'),
            icon: 'i-lucide-refresh-cw',
            duration: 0,
            actions: [
                {
                    label: $t('pwa.update.action.update'),
                    loadingAuto: true,
                    onClick: async () => {
                        await $pwa?.updateServiceWorker();
                    },
                },
                {
                    label: $t('pwa.update.action.later'),
                    variant: 'outline',
                    color: 'neutral',
                    onClick: () => {
                        $pwa?.cancelPrompt();
                    },
                },
            ],
        });
    },
    { immediate: true },
);
</script>

<template>
    <span class="hidden" />
</template>
