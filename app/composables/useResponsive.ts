import { useMediaQuery } from '@vueuse/core';

export function useResponsive() {
    const isMobile = useMediaQuery('(width < 48rem)');
    const isDesktop = useMediaQuery('(width >= 48rem)');

    return {
        isMobile,
        isDesktop,
    };
}
