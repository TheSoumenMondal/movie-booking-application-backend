import z from 'zod';

export const createMovieSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  casts: z.array(z.string().min(1, 'Cast ID is required')).min(1, 'At least one cast is required'),
  trailerUrl: z.url('Invalid URL format for trailerUrl'),
  director: z.string().min(1, 'Director ID is required'),
  releaseDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Invalid date format',
    })
    .transform((val) => new Date(val)),
  duration: z.number().min(1, 'Duration must be at least 1 minute'),
  languages: z
    .array(z.string().min(1, 'Language cannot be empty'))
    .min(1, 'At least one language is required'),
  genres: z
    .array(z.string().min(1, 'Genre cannot be empty'))
    .min(1, 'At least one genre is required'),
  releaseStatus: z.enum(['RELEASED', 'UNRELEASED', 'COMING_SOON'], 'Invalid release status'),
  posterUrl: z.url('Invalid URL format for posterUrl'),
});

export type CreateMovieDataType = z.infer<typeof createMovieSchema>;

export const updateMovieSchema = createMovieSchema.partial();
export type UpdateMovieDataType = z.infer<typeof updateMovieSchema>;
