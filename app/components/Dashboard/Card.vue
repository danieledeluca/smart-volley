<script setup lang="ts">
const { pageCardProps, badgeProps } = defineProps<DashboardCard>();
</script>

<template>
    <UPageCard
        variant="subtle"
        v-bind="pageCardProps"
        :ui="{
            leading: 'mb-6',
            title: 'text-sm text-muted font-normal',
            description: 'text-3xl font-semibold text-highlighted',
        }"
    >
        <UBadge
            v-if="badgeProps"
            v-bind="badgeProps"
            variant="subtle"
            class="absolute top-4 right-4 sm:top-6 sm:right-6"
        />
    </UPageCard>
</template>
