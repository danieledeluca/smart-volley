import type { SerializeObject } from 'nitropack';

import { relations } from 'drizzle-orm';
import { index, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod';

import type { findCourses } from '../queries/courses';

import { $t } from '../../../shared/utils/i18n';
import { activity } from './activity';
import { enrollment } from './enrollment';

export const course = pgTable('course', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    code: text().notNull().unique(),
    name: text().notNull(),
    activityId: integer().notNull().references(() => activity.id),
    createdAt: timestamp().notNull().defaultNow(),
    updatedAt: timestamp().notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => [
    index().on(table.activityId),
]);

export const courseRelations = relations(course, ({ one, many }) => {
    return {
        activity: one(activity, {
            fields: [course.activityId],
            references: [activity.id],
        }),
        enrollments: many(enrollment),
    };
});

export const InsertCourse = createInsertSchema(course, {
    code: z.string($t('form.error.required')).trim().nonempty($t('form.error.required')),
    name: z.string($t('form.error.required')).trim().nonempty($t('form.error.required')),
    activityId: z.coerce.number($t('form.error.required')),
}).omit({
    createdAt: true,
    updatedAt: true,
});

export type InsertCourse = z.infer<typeof InsertCourse>;
export type SelectCourse = SerializeObject<typeof course.$inferSelect>;
export type SelectCourseWithRelations = SerializeObject<Awaited<ReturnType<typeof findCourses>>[number]>;
