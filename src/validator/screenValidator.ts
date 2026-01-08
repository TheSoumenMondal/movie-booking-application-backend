import z from 'zod';

export const createScreenDataValidator = z.object({
  theaterId: z.string().min(24),
  screenType: z.enum(['2D', '3D', 'IMAX']),
});

export const updateScreenDataValidator = createScreenDataValidator.partial();

export type CreateScreenData = z.infer<typeof createScreenDataValidator>;
export type UpdateScreenData = z.infer<typeof updateScreenDataValidator>;
