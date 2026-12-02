'use client';

import { useSyncExternalStore } from 'react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const subscribeToHydration = () => () => undefined;

const getHydrationSnapshot = () => true;

const getServerHydrationSnapshot = () => false;

const subscribe = (onChange: () => void) => {
    const mediaQuery = window.matchMedia(reducedMotionQuery);
    mediaQuery.addEventListener('change', onChange);

    return () => mediaQuery.removeEventListener('change', onChange);
};

const getSnapshot = () => window.matchMedia(reducedMotionQuery).matches;

const getServerSnapshot = () => false;

/**
 * Reads the reduced-motion preference with a deterministic server snapshot.
 */
export const useReducedMotionPreference = () => {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};

/**
 * Returns true after the initial server-rendered snapshot has hydrated.
 */
export const useIsHydrated = () => {
    return useSyncExternalStore(subscribeToHydration, getHydrationSnapshot, getServerHydrationSnapshot);
};
