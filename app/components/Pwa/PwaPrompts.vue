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
                    label: $t('pwa.install.action_install'),
                    loadingAuto: true,
                    onClick: async () => {
                        await $pwa?.install();
                    },
                },
                {
                    label: $t('pwa.install.action_cancel'),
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
            duration: 0,
            actions: [
                {
                    label: $t('pwa.update.action_update'),
                    icon: 'i-lucide-refresh-cw',
                    loadingAuto: true,
                    onClick: async () => {
                        await $pwa?.updateServiceWorker();
                    },
                },
                {
                    label: $t('pwa.update.action_later'),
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
