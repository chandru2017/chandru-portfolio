import { NextResponse } from 'next/server';
import { contactSchema } from '@/features/contact/schema';
import { env } from '@/config/env';

export const POST = async (request: Request) => {
    let body: unknown;
    try {
        body = await request.json();
    } catch (error) {
        if (error instanceof SyntaxError) {
            return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
        }

        console.error('Contact request parsing failed');
        return NextResponse.json({ error: 'Failed to process request. Please try again later.' }, { status: 400 });
    }

    const result = contactSchema.safeParse(body);
    if (!result.success) {
        return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }

    const { name, email, subject, message, website } = result.data;

    if (website) {
        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    }

    if (!env.RESEND_API_KEY || !env.EMAIL_FROM || !env.EMAIL_TO) {
        console.error('Contact delivery is unavailable because its environment variables are missing');
        return NextResponse.json(
            { error: 'Contact form delivery is temporarily unavailable. Please try again later.' },
            { status: 503 },
        );
    }

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: env.EMAIL_FROM,
                to: [env.EMAIL_TO],
                reply_to: email,
                subject: `Portfolio contact: ${subject}`,
                text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            }),
        });

        if (!response.ok) {
            console.error('Contact email delivery failed with status', response.status);
            return NextResponse.json(
                { error: 'Failed to send your message. Please try again later.' },
                { status: 502 },
            );
        }
    } catch (error) {
        console.error('Contact email delivery request failed', error instanceof Error ? error.name : 'Unknown error');
        return NextResponse.json({ error: 'Failed to send your message. Please try again later.' }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
};
