import type { InsertSeason } from '~~/lib/db/schema';

export function useSeasonForm() {
    const initialState: Partial<InsertSeason> = {
        startYear: new Date().getFullYear(),
        endYear: new Date().getFullYear() + 1,
    };

    const fields = computed<FormField<InsertSeason>[]>(() => {
        return [
            {
                renderAs: 'input-number',
                formFieldProps: {
                    label: $t('form.field.start_year.label'),
                    name: 'startYear',
                    required: true,
                },
                inputProps: {
                    placeholder: $t('form.field.start_year.placeholder'),
                    formatOptions: {
                        useGrouping: false,
                    },
                },
            },
            {
                renderAs: 'input-number',
                formFieldProps: {
                    label: $t('form.field.end_year.label'),
                    name: 'endYear',
                    required: true,
                },
                inputProps: {
                    placeholder: $t('form.field.end_year.placeholder'),
                    formatOptions: {
                        useGrouping: false,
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
