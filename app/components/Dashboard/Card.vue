<script setup lang="ts">
const { pageCardProps, badgeProps } = defineProps<DashboardCard>();
</script>

<template>
    <UPageCard
        variant="subtle"
        v-bind="pageCardProps"
        :ui="{
            container: 'min-w-0',
            body: 'w-full',
            title: 'flex items-center gap-2',
            description: 'text-3xl font-semibold text-highlighted',
        }"
    >
        <template #title>
            <div class="truncate text-sm font-normal text-muted">
                {{ pageCardProps.title }}
            </div>
            <UBadge
                v-if="badgeProps"
                v-bind="badgeProps"
                variant="subtle"
                class="ml-auto"
            />
        </template>
    </UPageCard>
</template>
