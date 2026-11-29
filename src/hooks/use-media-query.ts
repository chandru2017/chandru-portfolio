'use client';

import { useSyncExternalStore } from 'react';

/**
 * Reads a media query with a deterministic server snapshot.
 */
export function useMediaQuery(query: string) {
    const subscribe = (onChange: () => void) => {
        const mediaQuery = window.matchMedia(query);
        mediaQuery.addEventListener('change', onChange);
        return () => mediaQuery.removeEventListener('change', onChange);
    };

    const getSnapshot = () => window.matchMedia(query).matches;

    const getServerSnapshot = () => false;

    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}