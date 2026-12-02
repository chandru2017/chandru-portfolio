'use client';

import { useEffect, useRef, useState } from 'react';
import type { ContactFormData } from '@/features/contact/schema';
import type { ContactFormSubmissionState } from '@/features/contact/types';

const STATUS_RESET_DELAY = 5000;
const FALLBACK_ERROR_MESSAGE = 'Something went wrong. Please try again.';

const getApiErrorMessage = (responseBody: unknown): string | undefined => {
    if (
        typeof responseBody === 'object' &&
        responseBody !== null &&
        'error' in responseBody &&
        typeof responseBody.error === 'string' &&
        responseBody.error.length > 0
    ) {
        return responseBody.error;
    }

    return undefined;
};

export const useContactForm = () => {
    const [submitState, setSubmitState] = useState<ContactFormSubmissionState>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const statusResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (statusResetTimerRef.current !== null) {
                clearTimeout(statusResetTimerRef.current);
            }
        },
        [],
    );

    const scheduleStatusReset = () => {
        if (statusResetTimerRef.current !== null) {
            clearTimeout(statusResetTimerRef.current);
        }

        statusResetTimerRef.current = setTimeout(() => {
            setSubmitState('idle');
            setErrorMessage('');
            statusResetTimerRef.current = null;
        }, STATUS_RESET_DELAY);
    };

    const submitContactForm = async (data: ContactFormData): Promise<boolean> => {
        if (data.website) {
            return false;
        }

        if (statusResetTimerRef.current !== null) {
            clearTimeout(statusResetTimerRef.current);
            statusResetTimerRef.current = null;
        }

        setSubmitState('idle');
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    subject: data.subject,
                    message: data.message,
                }),
            });

            const responseBody: unknown = await response.json();

            if (!response.ok) {
                throw new Error(getApiErrorMessage(responseBody) ?? 'Failed to send message');
            }

            setSubmitState('success');
            scheduleStatusReset();
            return true;
        } catch (error) {
            setSubmitState('error');
            setErrorMessage(error instanceof Error ? error.message : FALLBACK_ERROR_MESSAGE);
            scheduleStatusReset();
            return false;
        }
    };

    return { errorMessage, submitContactForm, submitState };
};
