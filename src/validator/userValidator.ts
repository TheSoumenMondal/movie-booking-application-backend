import z from 'zod';

const createUserSchema = z.object({
  name: z.string().min(3).max(50),
  email: z.email(),
  password: z.string().min(6),
});

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export { createUserSchema };
