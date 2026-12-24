<script setup lang="ts">
import type { AvatarProps, ButtonProps, DropdownMenuItem, DropdownMenuProps, UserProps } from '@nuxt/ui';

const { showOnlyIcon, collapsed, additionalItems, dropdownMenuProps, buttonProps, userProps } = defineProps<{
    showOnlyIcon?: boolean;
    collapsed?: boolean;
    additionalItems?: DropdownMenuItem[];
    dropdownMenuProps?: Omit<DropdownMenuProps, 'items' | 'modal'>;
    buttonProps?: Omit<ButtonProps, 'label' | 'icon' | 'loading'>;
    userProps?: Omit<UserProps, 'name' | 'description' | 'avatar'>;
}>();

const authStore = useAuthStore();

const { user, isLoading } = storeToRefs(authStore);

const userRole = computed(() => user.value?.role
    ? $t(`auth.role.${user.value.role.toString()}`)
    : $t('auth.role.waiting'));
const userAvatarProps = computed<AvatarProps>(() => {
    const showUserImage = Boolean(user.value?.image) && !isLoading.value;

    return {
        src: showUserImage
            ? user.value?.image ?? undefined
            : undefined,
        alt: user.value?.name,
        loading: showUserImage ? 'lazy' : undefined,
        icon: isLoading.value ? 'i-lucide-loader-circle' : undefined,
        ui: {
            icon: 'animate-spin',
        },
    };
});

const dropdownMenuItems = computed(() => {
    const items: DropdownMenuItem[][] = [
        [
            {
                type: 'label',
                label: `${user.value?.name} (${userRole.value})`,
                avatar: userAvatarProps.value,
            },
        ],
    ];

    if (additionalItems) {
        items.push(additionalItems);
    }

    items.push([
        {
            label: $t('auth.sign_out'),
            icon: 'i-lucide-log-out',
            color: 'error',
            onSelect: () => authStore.signOut(),
        },
    ]);

    return items;
});
</script>

<template>
    <template v-if="user">
        <UDropdownMenu
            v-bind="dropdownMenuProps"
            :items="dropdownMenuItems"
            :modal="false"
            :ui="{ content: collapsed ? 'w-48' : 'w-(--reka-dropdown-menu-trigger-width)' }"
        >
            <UButton
                v-if="showOnlyIcon"
                variant="ghost"
                color="neutral"
                icon="i-lucide-menu"
            />
            <UButton
                v-else
                v-bind="buttonProps"
                :disabled="isLoading"
                class="min-w-0 data-[state=open]:bg-elevated"
            >
                <UUser
                    v-bind="userProps"
                    :name="user.name"
                    :description="userRole"
                    class="text-start"
                    :avatar="userAvatarProps"
                    :ui="{
                        root: 'min-w-0',
                        wrapper: 'min-w-0',
                        name: 'truncate',
                        description: 'truncate',
                    }"
                />
            </UButton>
        </UDropdownMenu>
    </template>
    <UButton
        v-else
        v-bind="buttonProps"
        :label="!showOnlyIcon ? $t('auth.sign_in.google') : undefined"
        icon="i-logos-google-icon"
        :loading="isLoading"
        class="min-w-0"
        @click="authStore.signIn"
    />
</template>
