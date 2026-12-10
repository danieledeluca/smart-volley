<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';

const colorMode = useColorMode();

const dropdownItems = computed<DropdownMenuItem[]>(() => {
    return [
        {
            label: $t('menu.appearance.label'),
            icon: 'i-lucide-sun-moon',
            children: [
                {
                    label: $t('menu.appearance.light'),
                    icon: 'i-lucide-sun',
                    type: 'checkbox',
                    checked: colorMode.value === 'light',
                    onSelect(e: Event) {
                        e.preventDefault();

                        colorMode.preference = 'light';
                    },
                },
                {
                    label: $t('menu.appearance.dark'),
                    icon: 'i-lucide-moon',
                    type: 'checkbox',
                    checked: colorMode.value === 'dark',
                    onSelect(e: Event) {
                        e.preventDefault();

                        colorMode.preference = 'dark';
                    },
                },
            ],
        },
    ];
});
</script>

<template>
    <UDashboardSidebar
        collapsible
        mode="slideover"
        class="group"
        resizable
        :ui="{ footer: 'lg:border-t lg:border-default group-data-[collapsed=true]:flex-col' }"
    >
        <template #header="{ collapsed }">
            <ULink to="/">
                <AppLogo v-if="!collapsed" class="max-h-8" />
                <NuxtImg v-else src="logo-small.png" alt="Smart Volley Logo" />
            </ULink>
        </template>

        <template #default="{ collapsed }">
            <AppMenu :collapsed />
        </template>

        <template #footer="{ collapsed }">
            <AuthButton
                :collapsed
                :additionalItems="dropdownItems"
                :dropdownMenuProps="{ content: { align: 'start' } }"
                :buttonProps="{
                    variant: 'ghost',
                    color: 'neutral',
                    trailingIcon: collapsed ? undefined : 'i-lucide-chevrons-up-down',
                    block: true,
                    square: collapsed,
                    ui: { trailingIcon: 'text-dimmed' },
                }"
                :userProps="{ size: collapsed ? '2xs' : undefined }"
            />
        </template>
    </UDashboardSidebar>
</template>
