<script setup lang="ts">
import type { SelectDashboardStats } from '~~/lib/db/queries/dashboard';

const { courses: _courses } = defineProps<{
    courses: SelectDashboardStats['courses'];
}>();

const courses = computed(() => {
    return _courses.map((course) => {
        return {
            name: course.courseName,
            payments: Number(course.currentPayments),
        };
    });
});
</script>

<template>
    <UChart
        type="bar"
        :data="courses"
        index="name"
        :categories="[{ key: 'payments', label: 'Totale pagamenti' }]"
        :format="(value) => formatPrice(value.toString())"
    />
</template>
