import type { InsertAthlete } from '~~/lib/db/schema';

import { CalendarDate } from '@internationalized/date';

export function useAthleteForm() {
    const parentsStore = useParentsStore();
    const { parentsItems, parentsPending } = storeToRefs(parentsStore);

    const initialState: Partial<InsertAthlete> = {
        name: undefined,
        birthdate: undefined,
        birthplace: undefined,
        fiscalCode: undefined,
        address: undefined,
        phoneNumber: undefined,
        email: undefined,
        parentId: undefined,
    };

    const currentDate = new Date();
    const maxDate = new CalendarDate(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());

    const fields = computed<FormFieldGroup<InsertAthlete>[]>(() => {
        return [
            {
                title: $t('form.athlete.add.group.personal_information'),
                icon: 'i-lucide-id-card',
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
                        renderAs: 'input-date',
                        formFieldProps: {
                            label: $t('form.field.birthdate.label'),
                            name: 'birthdate',
                            required: true,
                        },
                        inputProps: {
                            maxValue: maxDate,
                        },
                        calendarProps: {
                            maxValue: maxDate,
                        },
                    },
                    {
                        renderAs: 'input-address',
                        formFieldProps: {
                            label: $t('form.field.birthplace.label'),
                            name: 'birthplace',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.birthplace.placeholder'),
                        },
                        autocompleteOptions: {
                            types: ['(regions)'],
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
                title: $t('form.athlete.add.group.address_contacts'),
                icon: 'i-lucide-notebook',
                fields: [
                    {
                        renderAs: 'input-address',
                        formFieldProps: {
                            label: $t('form.field.address.label'),
                            name: 'address',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.address.placeholder'),
                        },
                        autocompleteOptions: {
                            types: ['address'],
                        },
                    },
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
            {
                title: $t('form.athlete.add.group.parent'),
                icon: 'i-lucide-user',
                fields: [
                    {
                        renderAs: 'select-menu',
                        formFieldProps: {
                            name: 'parentId',
                        },
                        selectProps: {
                            placeholder: $t('form.field.parent_id.placeholder'),
                            items: parentsItems.value,
                            loading: parentsPending.value,
                            clear: true,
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
