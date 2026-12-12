import type { InsertCourse } from '~~/lib/db/schema';

export function useCourseForm() {
    const activitiesStore = useActivitiesStore();
    const { activitiesItems } = storeToRefs(activitiesStore);

    const initialState: Partial<InsertCourse> = {
        code: undefined,
        name: undefined,
        activityId: undefined,
    };

    const fields = computed<FormFieldGroup<InsertCourse>[]>(() => {
        return [
            {
                fields: [
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.course_code.label'),
                            name: 'code',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.course_code.placeholder'),
                        },
                    },
                    {
                        renderAs: 'input',
                        formFieldProps: {
                            label: $t('form.field.course_name.label'),
                            name: 'name',
                            required: true,
                        },
                        inputProps: {
                            placeholder: $t('form.field.course_name.placeholder'),
                        },
                    },

                ],
            },
            {
                title: $t('form.course.add.group.activity'),
                icon: 'i-lucide-zap',
                fields: [
                    {
                        renderAs: 'radio-group',
                        formFieldProps: {
                            name: 'activityId',
                            required: true,
                        },
                        radioGroupProps: {
                            items: activitiesItems.value,
                            variant: 'table',
                            orientation: 'horizontal',
                            indicator: 'hidden',
                            ui: {
                                item: 'w-full',
                            },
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
