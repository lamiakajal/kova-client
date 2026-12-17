import { z } from 'zod';

export const PASSWORD_MIN_LENGTH = 6;

export const passwordRules = [
  {
    id: 'length',
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    test: (v: string) => v.length >= PASSWORD_MIN_LENGTH,
  },
  { id: 'upper', label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
] as const;

/** Returns an error message for the first rule the password breaks, or null when valid. */
export function getPasswordError(password: string): string | null {
  const broken = passwordRules.find((rule) => !rule.test(password));
  return broken ? `Password needs ${broken.label.toLowerCase()}` : null;
}

export const passwordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters`)
  .regex(/[A-Z]/, 'Password needs at least one uppercase letter')
  .regex(/[a-z]/, 'Password needs at least one lowercase letter');

export const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
});

export const registerSchema = z
  .object({
    accountType: z.enum(['buy', 'sell']),
    name: z.string().trim().min(2, 'Enter your full name').max(80),
    email: z.email('Enter a valid email address'),
    password: passwordSchema,
    confirmPassword: z.string(),
    businessName: z.string().trim().max(120).optional(),
    businessDescription: z.string().trim().max(600).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Passwords do not match',
      });
    }
    if (data.accountType === 'sell') {
      if (!data.businessName || data.businessName.length < 2) {
        ctx.addIssue({
          code: 'custom',
          path: ['businessName'],
          message: 'Enter your shop or business name',
        });
      }
      if (!data.businessDescription || data.businessDescription.length < 20) {
        ctx.addIssue({
          code: 'custom',
          path: ['businessDescription'],
          message: 'Tell buyers a little about what you sell (20+ characters)',
        });
      }
    }
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
