'use client';

import { cn } from '@/lib/utils';
import { Mail, MessageSquare, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { useContactForm } from '@/features/contact/hooks/useContactForm';
import { contactSchema, type ContactFormData } from '@/features/contact/schema';

export const ContactForm = () => {
    const { errorMessage, submitContactForm, submitState } = useContactForm();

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
        const wasSubmitted = await submitContactForm(data);
        if (wasSubmitted) {
            reset();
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
                <Label htmlFor="name" className="text-foreground text-sm font-medium">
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
                        submitState === 'success' && 'bg-muted/50',
                    )}
                />
                {errors.name && (
                    <p id="name-error" className="text-destructive flex items-center gap-1 text-sm" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Email field */}
            <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground text-sm font-medium">
                    Email
                </Label>
                <div className="relative">
                    <Mail
                        className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2"
                        aria-hidden="true"
                    />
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
                            submitState === 'success' && 'bg-muted/50',
                        )}
                    />
                </div>
                {errors.email && (
                    <p id="email-error" className="text-destructive flex items-center gap-1 text-sm" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Subject field */}
            <div className="space-y-2">
                <Label htmlFor="subject" className="text-foreground text-sm font-medium">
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
                        submitState === 'success' && 'bg-muted/50',
                    )}
                />
                {errors.subject && (
                    <p id="subject-error" className="text-destructive flex items-center gap-1 text-sm" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.subject.message}
                    </p>
                )}
            </div>

            {/* Message field */}
            <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground text-sm font-medium">
                    Message
                </Label>
                <div className="relative">
                    <MessageSquare className="text-muted-foreground absolute top-3 left-3 size-4" aria-hidden="true" />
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
                            submitState === 'success' && 'bg-muted/50',
                        )}
                    />
                </div>
                {errors.message && (
                    <p id="message-error" className="text-destructive flex items-center gap-1 text-sm" role="alert">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {errors.message.message}
                    </p>
                )}
            </div>

            {/* Submit button and status */}
            <div className="space-y-4">
                <Button
                    type="submit"
                    className="min-h-[48px] w-full gap-2 sm:w-auto"
                    disabled={isSubmitting || submitState === 'success'}
                    aria-busy={isSubmitting}
                >
                    {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                    {submitState === 'success' && <CheckCircle className="size-4" aria-hidden="true" />}
                    {!isSubmitting && submitState !== 'success' && <Send className="size-4" aria-hidden="true" />}
                    <span>
                        {isSubmitting ? 'Sending...' : submitState === 'success' ? 'Message Sent!' : 'Send Message'}
                    </span>
                </Button>

                {/* Error message */}
                {submitState === 'error' && (
                    <div
                        className="border-destructive/30 bg-destructive/10 text-destructive flex items-center gap-2 rounded-lg border p-4 text-sm"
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
};
