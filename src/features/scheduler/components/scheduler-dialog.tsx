'use client';

import { cn } from '@/lib/utils';
import { Mail, Phone, X, Loader2 } from 'lucide-react';
import { LinkedinIcon } from '@/components/ui-custom/brand-icons';
import { profile } from '@/content/profile';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from '@/components/ui/dialog';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSchedulerOpen } from '@/store/ui-slice';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { env } from '@/config/env';
import { useEffect, useRef, useState, useCallback } from 'react';

export const SchedulerDialog = () => {
    const dispatch = useAppDispatch();
    const isOpen = useAppSelector((state) => state.ui.schedulerOpen);
    const reduceMotion = useReducedMotionPreference();
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const [showFallback, setShowFallback] = useState(false);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    const handleClose = useCallback(() => {
        dispatch(setSchedulerOpen(false));
    }, [dispatch]);

    // Focus trap and restore focus
    useEffect(() => {
        if (isOpen) {
            previousActiveElement.current = document.activeElement as HTMLElement;
            // Focus the dialog content for accessibility
            setTimeout(() => {
                iframeRef.current?.focus();
            }, 100);
        } else if (previousActiveElement.current) {
            previousActiveElement.current.focus();
        }
    }, [isOpen]);

    // Handle escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                handleClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleClose]);

    // Lazy load iframe when dialog opens
    useEffect(() => {
        if (isOpen && !iframeLoaded) {
            // Use setTimeout to avoid synchronous state update in effect
            const timer = setTimeout(() => {
                setIframeLoaded(true);
            }, 0);

            // Show fallback after 5 seconds if iframe doesn't load
            const fallbackTimer = setTimeout(() => {
                if (!showFallback) setShowFallback(true);
            }, 5000);

            return () => {
                clearTimeout(timer);
                clearTimeout(fallbackTimer);
            };
        }
    }, [isOpen, iframeLoaded, showFallback]);

    if (!isOpen) return null;

    const schedulerUrl = env.NEXT_PUBLIC_SCHEDULER_URL || 'https://cal.com';

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent
                className={cn(
                    'max-h-[90vh] max-w-2xl overflow-hidden p-4 sm:p-6',
                    reduceMotion
                        ? ''
                        : 'data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=closed]:fade-out-0',
                )}
            >
                <div className="flex h-full flex-col">
                    <DialogHeader className="flex flex-shrink-0 items-center justify-between">
                        <DialogTitle className="text-foreground text-xl font-bold">Schedule an Interview</DialogTitle>
                        <DialogClose
                            className="border-border bg-background hover:bg-muted focus-visible:ring-ring size-8 rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                            aria-label="Close scheduler dialog"
                        >
                            <X className="size-4" aria-hidden="true" />
                        </DialogClose>
                    </DialogHeader>

                    <DialogDescription className="text-muted-foreground mt-2 flex-shrink-0 text-sm">
                        Choose a time that works best for you. If the scheduler doesn&apos;t load, use the contact
                        options below.
                    </DialogDescription>

                    {/* Cal.com/Calendly embed - lazy loaded via iframe */}
                    <div
                        className={cn(
                            'border-border bg-background relative min-h-[500px] w-full flex-1 overflow-hidden rounded-xl border',
                            reduceMotion ? '' : 'transition-opacity duration-300',
                            !iframeLoaded && 'opacity-0',
                            iframeLoaded && !showFallback && 'opacity-100',
                        )}
                        role="region"
                        aria-label="Interview scheduler"
                    >
                        {iframeLoaded && (
                            <iframe
                                ref={iframeRef}
                                src={schedulerUrl}
                                title="Calendly scheduler for interview booking"
                                loading="lazy"
                                allow="clipboard-write; clipboard-read; web-share"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0 h-full w-full border-0"
                                sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                                onLoad={() => setShowFallback(false)}
                            />
                        )}

                        {!iframeLoaded && (
                            <div className="bg-background/50 absolute inset-0 flex items-center justify-center">
                                <Loader2 className="text-primary size-8 animate-spin" aria-hidden="true" />
                                <span className="sr-only">Loading scheduler...</span>
                            </div>
                        )}

                        {showFallback && (
                            <div
                                className="bg-background/80 absolute inset-0 flex items-center justify-center p-6 backdrop-blur-sm"
                                role="alert"
                            >
                                <div className="text-center">
                                    <p className="text-muted-foreground mb-4">
                                        Unable to load the scheduler. Please use the contact options below.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Fallback contact buttons - email, phone, and LinkedIn */}
                    <DialogFooter className="border-border/20 mt-6 flex-shrink-0 border-t pt-6">
                        <div className="flex w-full flex-col gap-3 sm:flex-row">
                            <a
                                href={`mailto:${profile.email}?subject=${encodeURIComponent('Interview Request')}&body=${encodeURIComponent(`Hi ${profile.name},\n\nI&apos;d like to schedule an interview.`)}`}
                                className="bg-primary text-primary-foreground hover:bg-primary/80 focus-visible:ring-ring flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Send email to schedule interview"
                            >
                                <Mail aria-hidden="true" className="size-4" />
                                Email
                            </a>
                            <a
                                href={`tel:${profile.phone}`}
                                className="border-border bg-background text-foreground hover:bg-muted focus-visible:ring-ring flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2"
                                aria-label="Call to schedule interview"
                            >
                                <Phone aria-hidden="true" className="size-4" />
                                Call
                            </a>
                            <a
                                href={profile.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-border bg-background text-foreground hover:bg-muted focus-visible:ring-ring flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2"
                                aria-label="View LinkedIn profile"
                            >
                                <LinkedinIcon aria-hidden="true" className="size-4" />
                                LinkedIn
                            </a>
                        </div>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
};
