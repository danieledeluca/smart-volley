import type { InsertActivity } from '~~/lib/db/schema';

import { ACTIVITY_ICON_PREFIX, DEFAULT_ACTIVITY_ICON } from '~~/lib/utils/constants';

export function useActivityForm() {
    const initialState: Partial<InsertActivity> = {
        name: undefined,
        icon: DEFAULT_ACTIVITY_ICON.replace(ACTIVITY_ICON_PREFIX, ''),
    };

    const fields = computed<FormField<InsertActivity>[]>(() => {
        return [
            {
                renderAs: 'input',
                formFieldProps: {
                    label: $t('form.field.activity_name.label'),
                    name: 'name',
                    required: true,
                },
                inputProps: {
                    placeholder: $t('form.field.activity_name.placeholder'),
                },
            },
            {
                renderAs: 'input',
                formFieldProps: {
                    label: $t('form.field.activity_icon.label'),
                    name: 'icon',
                    required: true,
                },
                inputProps: {
                    placeholder: $t('form.field.activity_icon.placeholder'),
                    ui: {
                        base: 'pl-16',
                    },
                },
            },
        ];
    });

    return {
        initialState,
        fields,
    };
}
