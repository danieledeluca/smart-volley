import { eq, sql } from 'drizzle-orm';

import db from '..';
import { activity, course, enrollment, season } from '../schema';

export async function findDashboardStats(seasonStartYear: number) {
    const payments = sql`(
        coalesce(${enrollment.firstPayment}, 0)
        + coalesce(${enrollment.secondPayment}, 0)
        + coalesce(${enrollment.thirdPayment}, 0)
    )`;
    const inCurrent = sql`${season.startYear} = ${seasonStartYear}`;
    const inPrevious = sql`${season.endYear} = ${seasonStartYear}`;
    const expiring = sql`${inCurrent}
        AND ${enrollment.certificateExpirationDate} > current_date
        AND ${enrollment.certificateExpirationDate} <= current_date + 30`;

    const [activityStats, courseStats] = await Promise.all([
        db.select({
            activityId: activity.id,
            activityName: activity.name,
            activityIcon: activity.icon,
            totalEnrollments: sql<number>`count(*)::int`,
            totalPayments: sql<string>`coalesce(sum(${payments}), 0)::text`,
            currentEnrollments: sql<number>`(count(*) FILTER (WHERE ${inCurrent}))::int`,
            previousEnrollments: sql<number>`(count(*) FILTER (WHERE ${inPrevious}))::int`,
            currentPayments: sql<string>`coalesce(sum(${payments}) FILTER (WHERE ${inCurrent}), 0)::text`,
            previousPayments: sql<string>`coalesce(sum(${payments}) FILTER (WHERE ${inPrevious}), 0)::text`,
            expiringCertificates: sql<number>`(count(*) FILTER (WHERE ${expiring}))::int`,
        })
            .from(enrollment)
            .innerJoin(season, eq(enrollment.seasonId, season.id))
            .innerJoin(course, eq(enrollment.courseId, course.id))
            .innerJoin(activity, eq(course.activityId, activity.id))
            .groupBy(activity.id, activity.name)
            .orderBy(activity.name),
        db.select({
            activityId: course.activityId,
            courseId: course.id,
            courseCode: course.code,
            courseName: course.name,
            currentPayments: sql<string>`coalesce(sum(${payments}), 0)::text`,
        })
            .from(enrollment)
            .innerJoin(season, eq(enrollment.seasonId, season.id))
            .innerJoin(course, eq(enrollment.courseId, course.id))
            .where(inCurrent)
            .groupBy(course.id)
            .having(sql`sum(${payments}) > 0`)
            .orderBy(course.name),
    ]);

    return activityStats.map((stats) => ({
        ...stats,
        courses: courseStats.filter((row) => row.activityId === stats.activityId),
    }));
}

export type SelectDashboardStats = Awaited<ReturnType<typeof findDashboardStats>>[number];
