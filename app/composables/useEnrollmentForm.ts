import type { InputNumberProps, RadioGroupItem, RadioGroupProps } from '@nuxt/ui';
import type { InsertEnrollment } from '~~/lib/db/schema';

import { enrollmentPaymentType } from '~~/lib/db/schema';
import { FILE_ACCEPTED_TYPES, FILE_MAX_SIZE } from '~~/lib/utils/constants';
import { formatFileSize } from '~~/lib/utils/formatters';

export function useEnrollmentForm(formAction?: FormAction) {
    const athletesStore = useAthletesStore();
    const seasonsStore = useSeasonsStore();
    const coursesStore = useCoursesStore();

    const { athletesItems, athletesPending } = storeToRefs(athletesStore);
    const { seasonsItems, seasonsPending } = storeToRefs(seasonsStore);
    const { coursesItems, coursesPending } = storeToRefs(coursesStore);

    const initialState: Partial<InsertEnrollment> = {
        athleteId: undefined,
        seasonId: undefined,
        courseId: undefined,
        firstPayment: undefined,
        firstPaymentDate: undefined,
        firstPaymentType: undefined,
        secondPayment: undefined,
        secondPaymentDate: undefined,
        secondPaymentType: undefined,
        thirdPayment: undefined,
        thirdPaymentDate: undefined,
        thirdPaymentType: undefined,
        certificateExpirationDate: undefined,
        certificateStorageKey: undefined,
    };

    const paymentAmountInputProps: InputNumberProps = {
        step: 0.1,
        min: 0.1,
        formatOptions: {
            style: 'currency',
            currency: 'EUR',
            currencyDisplay: 'code',
            currencySign: 'accounting',
        },
    };

    const paymentTypeInputProps: RadioGroupProps = {
        items: enrollmentPaymentType.enumValues.map<RadioGroupItem>((type) => {
            return {
                label: $t(`form.field.payment_type.item.${type}`),
                value: type,
            };
        }),
        variant: 'table',
        orientation: 'horizontal',
        indicator: 'hidden',
        ui: {
            item: 'w-full',
        },
    };

    const fields = computed<FormFieldGroup<InsertEnrollment>[]>(() => {
        return [
            {
                title: $t('form.enrollment.add.group.athlete'),
                icon: 'i-lucide-user',
                fields: [
                    {
                        renderAs: 'select-menu',
                        formFieldProps: {
                            name: 'athleteId',
                            required: true,
                        },
                        selectProps: {
                            placeholder: $t('form.field.athlete_id.placeholder'),
                            items: athletesItems.value,
                            loading: athletesPending.value,
                            clear: true,
                        },
                    },
                ],
            },
            {
                title: $t('form.enrollment.add.group.season'),
                icon: 'i-lucide-calendar',
                fields: [
                    {
                        renderAs: 'select-menu',
                        formFieldProps: {
                            name: 'seasonId',
                            required: true,
                        },
                        selectProps: {
                            placeholder: $t('form.field.season_id.placeholder'),
                            items: seasonsItems.value,
                            loading: seasonsPending.value,
                            clear: true,
                        },
                    },
                ],
            },
            {
                title: $t('form.enrollment.add.group.course'),
                icon: 'i-lucide-dumbbell',
                fields: [
                    {
                        renderAs: 'select-menu',
                        formFieldProps: {
                            name: 'courseId',
                            required: true,
                        },
                        selectProps: {
                            placeholder: $t('form.field.course_id.placeholder'),
                            items: coursesItems.value,
                            loading: coursesPending.value,
                            clear: true,
                        },
                    },
                ],
            },
            {
                title: $t('form.enrollment.add.group.payment_information'),
                icon: 'i-lucide-badge-euro',
                fields: [
                    {
                        renderAs: 'input-number',
                        formFieldProps: {
                            label: $t('form.field.first_payment.label'),
                            name: 'firstPayment',
                        },
                        inputProps: {
                            placeholder: $t('form.field.payment_amount.placeholder'),
                            ...paymentAmountInputProps,
                        },
                    },
                    {
                        renderAs: 'input-date',
                        formFieldProps: {
                            label: $t('form.field.payment_date.label'),
                            name: 'firstPaymentDate',
                        },
                    },
                    {
                        renderAs: 'radio-group',
                        formFieldProps: {
                            label: $t('form.field.payment_type.label'),
                            name: 'firstPaymentType',
                        },
                        radioGroupProps: {
                            ...paymentTypeInputProps,
                        },
                    },
                    {
                        renderAs: 'input-number',
                        formFieldProps: {
                            label: $t('form.field.second_payment.label'),
                            name: 'secondPayment',
                        },
                        inputProps: {
                            placeholder: $t('form.field.payment_amount.placeholder'),
                            ...paymentAmountInputProps,
                        },
                    },
                    {
                        renderAs: 'input-date',
                        formFieldProps: {
                            label: $t('form.field.payment_date.label'),
                            name: 'secondPaymentDate',
                        },
                    },
                    {
                        renderAs: 'radio-group',
                        formFieldProps: {
                            label: $t('form.field.payment_type.label'),
                            name: 'secondPaymentType',
                        },
                        radioGroupProps: {
                            ...paymentTypeInputProps,
                        },
                    },
                    {
                        renderAs: 'input-number',
                        formFieldProps: {
                            label: $t('form.field.third_payment.label'),
                            name: 'thirdPayment',
                        },
                        inputProps: {
                            placeholder: $t('form.field.payment_amount.placeholder'),
                            ...paymentAmountInputProps,
                        },
                    },
                    {
                        renderAs: 'input-date',
                        formFieldProps: {
                            label: $t('form.field.payment_date.label'),
                            name: 'thirdPaymentDate',
                        },
                    },
                    {
                        renderAs: 'radio-group',
                        formFieldProps: {
                            label: $t('form.field.payment_type.label'),
                            name: 'thirdPaymentType',
                        },
                        radioGroupProps: {
                            ...paymentTypeInputProps,
                        },
                    },
                ],
            },
            {
                title: $t('form.enrollment.add.group.certificate'),
                icon: 'i-lucide-briefcase-medical',
                fields: [
                    {
                        renderAs: 'input-file',
                        formFieldProps: {
                            name: 'certificateStorageKey',
                            help: formAction === 'edit'
                                ? $t('form.field.certificate_storage_key.help')
                                : undefined,
                        },
                        fileUploadProps: {
                            description: $t(
                                'form.field.certificate_storage_key.description',
                                {
                                    size: formatFileSize(FILE_MAX_SIZE),
                                },
                            ),
                            accept: FILE_ACCEPTED_TYPES.join(','),
                            interactive: false,
                        },
                        buttonProps: {
                            variant: 'subtle',
                            color: 'neutral',
                        },
                    },
                    {
                        renderAs: 'input-date',
                        formFieldProps: {
                            label: $t('form.field.certificate_expiration_date.label'),
                            name: 'certificateExpirationDate',
                            help: formAction === 'add'
                                ? $t('form.field.certificate_expiration_date.help')
                                : undefined,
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
