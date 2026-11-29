import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(20, 'Message must be at least 20 characters'),
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate the request body
        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: 'Invalid form data', details: result.error.format() },
                { status: 400 }
            );
        }

        const { name, email, subject, message } = result.data;

        // Here you would typically:
        // 1. Send an email using a service like Resend, SendGrid, or Nodemailer
        // 2. Store in a database
        // 3. Send to a webhook (Slack, Discord, etc.)

        // For now, we'll log and return success
        console.log('Contact form submission:', {
            name,
            email,
            subject,
            message,
            timestamp: new Date().toISOString(),
        });

        // TODO: Integrate with email service (Resend, SendGrid, etc.)
        // Example with Resend:
        // await resend.emails.send({
        //   from: 'Portfolio <onboarding@resend.dev>',
        //   to: profile.email,
        //   subject: `Portfolio Contact: ${subject}`,
        //   html: `
        //     <h2>New Contact Form Submission</h2>
        //     <p><strong>Name:</strong> ${name}</p>
        //     <p><strong>Email:</strong> ${email}</p>
        //     <p><strong>Subject:</strong> ${subject}</p>
        //     <p><strong>Message:</strong></p>
        //     <p>${message.replace(/\n/g, '<br>')}</p>
        //   `,
        // });

        // Simulate network delay for better UX
        await new Promise((resolve) => setTimeout(resolve, 500));

        return NextResponse.json(
            { success: true, message: 'Message sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to process request. Please try again later.' },
            { status: 500 }
        );
    }
}