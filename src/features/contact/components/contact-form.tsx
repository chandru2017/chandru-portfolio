'use client';

import { cn } from '@/lib/utils';
import { Mail, MessageSquare, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(20, 'Message must be at least 20 characters'),
    // Honeypot field - should remain empty
    website: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
    const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        mode: 'onBlur',
    });

    const onSubmit = async (data: ContactFormData) => {
        // Honeypot check - if website field is filled, it's likely a bot
        if (data.website) {
            return; // Silently ignore
        }

        setSubmitState('submitting');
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

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to send message');
            }

            setSubmitState('success');
            reset();

            // Reset success state after 5 seconds
            setTimeout(() => {
                setSubmitState('idle');
            }, 5000);
        } catch (error) {
            setSubmitState('error');
            setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');

            // Reset error state after 5 seconds
            setTimeout(() => {
                setSubmitState('idle');
            }, 5000);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            {/* Honeypot field - hidden from users but visible to bots */}
            <input
                {...register('website')}
                tabIndex={-1}
                autoComplete="off"
                style={{
                    position: 'absolute',
                    left: '-9999px',
                    opacity: 0,
                    pointerEvents: 'none',
                    height: 0,
                    width: 0,
                }}
                aria-hidden="true"
            />

            {/* Name field */}
            <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground">
                    Name
                </Label>
                <Input
                    id="name"
                    placeholder="Your name"
                    {...register('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    disabled={isSubmitting || submitState === 'success'}
                    className={cn(
                        errors.name && 'border-destructive focus-visible:ring-destructive',
                        submitState === 'success' && 'bg-muted/50'
                    )}
                />
                {errors.name && (
                    <p id="name-error" className="text-sm text-destructive flex items-center gap-1" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email field */}
            <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                </Label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        {...register('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        disabled={isSubmitting || submitState === 'success'}
                        className={cn(
                            'pl-10',
                            errors.email && 'border-destructive focus-visible:ring-destructive',
                            submitState === 'success' && 'bg-muted/50'
                        )}
                    />
                </div>
                {errors.email && (
                    <p id="email-error" className="text-sm text-destructive flex items-center gap-1" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Subject field */}
            <div className="space-y-2">
                <Label htmlFor="subject" className="text-sm font-medium text-foreground">
                    Subject
                </Label>
                <Input
                    id="subject"
                    placeholder="Interview opportunity / Collaboration / Question"
                    {...register('subject')}
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    disabled={isSubmitting || submitState === 'success'}
                    className={cn(
                        errors.subject && 'border-destructive focus-visible:ring-destructive',
                        submitState === 'success' && 'bg-muted/50'
                    )}
                />
                {errors.subject && (
                    <p id="subject-error" className="text-sm text-destructive flex items-center gap-1" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.subject.message}
                    </p>
                )}
            </div>

            {/* Message field */}
            <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                </Label>
                <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
                    <Textarea
                        id="message"
                        placeholder="Tell me about the role, project, or question..."
                        rows={5}
                        {...register('message')}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        disabled={isSubmitting || submitState === 'success'}
                        className={cn(
                            'pl-10',
                            errors.message && 'border-destructive focus-visible:ring-destructive',
                            submitState === 'success' && 'bg-muted/50'
                        )}
                    />
                </div>
                {errors.message && (
                    <p id="message-error" className="text-sm text-destructive flex items-center gap-1" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.message.message}
                    </p>
                )}
            </div>

            {/* Submit button and status */}
            <div className="space-y-4">
                <Button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] gap-2"
                    disabled={isSubmitting || submitState === 'success'}
                    aria-busy={isSubmitting}
                >
                    {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                    {submitState === 'success' && <CheckCircle className="size-4" aria-hidden="true" />}
                    {!isSubmitting && submitState !== 'success' && <Send className="size-4" aria-hidden="true" />}
                    <span>
                        {isSubmitting
                            ? 'Sending...'
                            : submitState === 'success'
                            ? 'Message Sent!'
                            : 'Send Message'}
                    </span>
                </Button>

                {/* Error message */}
                {submitState === 'error' && (
                    <div
                        className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
                        role="alert"
                        aria-live="polite"
                    >
                        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                        <p>{errorMessage}</p>
                    </div>
                )}

                {/* Success message */}
                {submitState === 'success' && (
                    <div
                        className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-600 dark:text-green-400"
                        role="status"
                        aria-live="polite"
                    >
                        <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                        <p>Thanks for reaching out! I&apos;ll get back to you soon.</p>
                    </div>
                )}
            </div>
        </form>
    );
}