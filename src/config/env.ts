import { z } from 'zod';

const envSchema = z.object({
    NEXT_PUBLIC_SCHEDULER_URL: z
        .string()
        .url('NEXT_PUBLIC_SCHEDULER_URL must be a valid URL')
        .optional()
        .default('https://cal.com'),
    RESEND_API_KEY: z.string().min(1).optional(),
    EMAIL_FROM: z.string().min(1).optional(),
    EMAIL_TO: z.string().email().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (parsed.success === false) {
    console.error('Invalid environment variables:', parsed.error.format());
    process.exit(1);
}

export const env = parsed.data;
export type Env = z.infer<typeof envSchema>;
