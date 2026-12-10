<script setup lang="ts">
const { isMobile } = useResponsive();
const authStore = useAuthStore();

const { canView } = storeToRefs(authStore);
</script>

<template>
    <UHeader :toggle="false" :ui="{ right: 'min-w-0 flex-1' }">
        <template #title>
            <AppLogo class="h-8" />
        </template>

        <template #right>
            <UColorModeButton />
            <AuthButton
                :showMenuButton="isMobile"
                :collapsed="true"
                :additionalItems="canView ? [
                    {
                        label: $t('menu.dashboard'),
                        to: '/dashboard',
                        icon: 'i-lucide-layout-dashboard',
                    },
                ] : undefined"
                :dropdownMenuProps="{ content: { align: 'end' } }"
                :buttonProps="{ variant: 'ghost', color: 'neutral' }"
            />
        </template>
    </UHeader>
</template>
