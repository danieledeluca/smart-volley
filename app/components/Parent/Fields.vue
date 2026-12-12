<script setup lang="ts">
import type { InsertParent } from '~~/lib/db/schema';

const state = defineModel<Partial<InsertParent>>('state', { required: true });

const { fields } = useParentForm();
</script>

<template>
    <FormFieldGroup
        v-for="(group, index) in fields"
        :key="index"
        :title="group.title"
        :icon="group.icon"
    >
        <FormField
            v-for="(field, fieldIndex) in group.fields"
            :key="fieldIndex"
            v-model="state[field.formFieldProps.name]"
            :field
        />
    </FormFieldGroup>
</template>
