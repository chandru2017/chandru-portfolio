import { z } from 'zod';

const contactFieldsSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    message: z.string().min(20, 'Message must be at least 20 characters'),
});

export const contactSchema = contactFieldsSchema.extend({
    website: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
