<script setup lang="ts">
import type { InsertSeason } from '~~/lib/db/schema';

const state = defineModel<Partial<InsertSeason>>('state', { required: true });

const { fields } = useSeasonForm();
</script>

<template>
    <div class="space-y-4">
        <FormField
            v-for="(field, index) in fields"
            :key="index"
            v-model="state[field.formFieldProps.name]"
            :field
        />
    </div>
</template>
