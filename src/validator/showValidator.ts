import z from 'zod';

export const createShowDataValidator = z.object({
  movieId: z.string().min(24, 'Movie ID is required'),
  screenId: z.string().min(24, 'Screen ID is required'),
  theaterId: z.string().min(24, 'Theater ID is required'),
  startTime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Start time must be a valid date string',
  }),
  endTime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'End time must be a valid date string',
  }),
});

export type createShowDataValidationType = z.infer<typeof createShowDataValidator>;
