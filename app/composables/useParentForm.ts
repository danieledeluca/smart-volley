import type { InsertParent } from '~~/lib/db/schema';

export function useParentForm() {
    const initialState: Partial<InsertParent> = {
        name: undefined,
        fiscalCode: undefined,
        phoneNumber: undefined,
        email: undefined,
    };

    const fields = computed<FormFieldGroup<InsertParent>[]>(() => {
        return [
            {
                title: $t('form.parent.add.group.personal_information'),
                icon: 'i-lucide-user',
                fields: [
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.name.label'),
                            name: 'name',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.name.placeholder'),
                        },
                    },
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.fiscal_code.label'),
                            name: 'fiscalCode',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.fiscal_code.placeholder'),
                        },
                    },
                ],
            },
            {
                title: $t('form.parent.add.group.contacts'),
                icon: 'i-lucide-notebook',
                fields: [
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.phone_number.label'),
                            name: 'phoneNumber',
                        },
                        inputProps: {
                            placeholder: $t('form.field.phone_number.placeholder'),
                        },
                    },
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.email.label'),
                            name: 'email',
                        },
                        inputProps: {
                            placeholder: $t('form.field.email.placeholder'),
                        },
                    },
                ],
            },
        ];
    });

    return {
        initialState,
        fields,
    };
}
