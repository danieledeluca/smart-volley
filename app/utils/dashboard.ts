import type { SelectDashboardStats } from '~~/lib/db/queries/dashboard';
import type { SelectEnrollmentsWithRelations } from '~~/lib/db/schema';

function getTrend(current = 0, previous = 0): DashboardCard['badgeProps'] {
    if (previous === 0) {
        return undefined;
    }

    const difference = current - previous;

    if (difference === 0) {
        return {
            label: '0%',
            color: 'neutral',
            icon: 'i-lucide-minus',
        };
    }

    const percentage = `${(((current / previous) * 100) - 100).toFixed(1)}%`;

    return difference > 0
        ? {
                label: `+${percentage}`,
                color: 'success',
                icon: 'i-lucide-trending-up',
            }
        : {
                label: percentage,
                color: 'error',
                icon: 'i-lucide-trending-down',
            };
}

function getCurrentSeasonEnrollmentsCard(stats: SelectDashboardStats, seasonId?: number): DashboardCard {
    return {
        pageCardProps: {
            title: $t('card.dashboard.enrollments'),
            description: stats.currentEnrollments.toString(),
            to: {
                path: '/dashboard/enrollments',
                query: {
                    seasonId,
                    activityId: stats.activityId,
                } satisfies EnrollmentsFilters,
            },
        },
        badgeProps: getTrend(stats.currentEnrollments, stats.previousEnrollments),
    };
}

function getCurrentSeasonPaymentsCard(stats: SelectDashboardStats, seasonId?: number): DashboardCard {
    return {
        pageCardProps: {
            title: $t('card.dashboard.payments'),
            description: formatPrice(stats.currentPayments),
            to: {
                path: '/dashboard/payments',
                query: {
                    seasonId,
                    activityId: stats.activityId,
                } satisfies EnrollmentsFilters,
            },
        },
        badgeProps: getTrend(Number(stats.currentPayments), Number(stats.previousPayments)),
    };
}

function getCurrentSeasonExpiringCertificateCard(stats: SelectDashboardStats, seasonId?: number): DashboardCard {
    return {
        pageCardProps: {
            title: $t('card.dashboard.expiring_certificates'),
            description: stats.expiringCertificates.toString(),
            to: {
                path: '/dashboard/certificates',
                query: {
                    seasonId,
                    activityId: stats.activityId,
                    certificateStatus: ['valid'],
                    sortField: 'certificateExpirationDate',
                    sortOrder: 'asc',
                } satisfies EnrollmentsFilters & TableSorting<SelectEnrollmentsWithRelations>,
            },
        },
        badgeProps: {
            label: $t('card.dashboard.expiring_certificates_badge'),
            color: stats.expiringCertificates > 0
                ? 'warning'
                : 'neutral',
            icon: 'i-lucide-calendar',
        },
    };
}

export function getDashboardCards(stats: SelectDashboardStats, seasonId?: number) {
    return [
        getCurrentSeasonEnrollmentsCard(stats, seasonId),
        getCurrentSeasonPaymentsCard(stats, seasonId),
        getCurrentSeasonExpiringCertificateCard(stats, seasonId),
    ];
}
