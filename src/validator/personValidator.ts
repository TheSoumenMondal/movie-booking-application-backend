import z from 'zod';

export type RoleType = 'ACTOR' | 'DIRECTOR' | 'PRODUCER';

export const createPersonSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  bio: z.string().min(1, 'Bio is required'),
  profileImageUrl: z.url('Invalid URL format for profileImageUrl'),
  roles: z
    .array(z.enum(['ACTOR', 'DIRECTOR', 'PRODUCER'] as const))
    .min(1, 'At least one role is required'),
  dateOfBirth: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid date format',
    })
    .transform((val) => new Date(val)),
  nationality: z.string().min(1, 'Nationality is required'),
});

export type CreatePersonDataType = z.infer<typeof createPersonSchema>;
