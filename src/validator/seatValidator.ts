import z from 'zod';

const createseatvalidator = z.object({
  screenId: z.string().min(1, { message: 'Screen ID is required' }),
  seatNumber: z.array(z.string().min(1, { message: 'Seat number cannot be empty' })),
  seatType: z.enum(['REGULAR', 'PREMIUM', 'VIP'], { message: 'Seat type is required' }),
});

export type createSeatDataValidationType = z.infer<typeof createseatvalidator>;

export { createseatvalidator };
