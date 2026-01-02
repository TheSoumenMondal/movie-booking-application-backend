import z from 'zod';

export const createTheaterSchema = z.object({
  name: z.string().min(1, 'Theater name is required'),
  description: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  pincode: z
    .number()
    .min(100000, 'Pincode must be at least 6 digits')
    .max(999999, 'Pincode must be at most 6 digits'),
  address: z.string().min(1, 'Address is required'),
  moviesPlaying: z
    .array(z.string().length(24, 'Each movie ID must be a valid 24-character MongoDB ObjectId'))
    .min(1, 'At least one movie must be playing')
    .optional(),
  numberOfScreens: z.number().min(1, 'There must be at least one screen in the theater'),
});

export const addMovieToTheaterSchema = z.object({
  moviesPlaying: z
    .array(z.string().length(24, 'Each movie ID must be a valid 24-character MongoDB ObjectId'))
    .min(1, 'At least one movie ID is required'),
});

export const updateTheaterSchema = createTheaterSchema.partial();

export type CreateTheaterInput = z.infer<typeof createTheaterSchema>;
export type AddMovieToTheaterInput = z.infer<typeof addMovieToTheaterSchema>;
export type UpdateTheaterInput = z.infer<typeof updateTheaterSchema>;
