import ValidationError from '../errors/ValidationError.js';
import SeatRepository from '../repositories/seatRepository.js';
import SeatService from '../services/seatService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createseatvalidator } from '../validator/seatValidator.js';

const seatRepository = new SeatRepository();
const seatService = new SeatService(seatRepository);

export const createSeatsForAScreen = asyncHandler(async (req, res) => {
  const seats = req.body;
  const createSeatValidatedData = createseatvalidator.safeParse(seats);
  if (!createSeatValidatedData.success) {
    throw new ValidationError('Invalid seat data');
  }

  const createdSeats = await seatService.createSeatsForAScreen(
    createSeatValidatedData.data.screenId,
    createSeatValidatedData.data,
  );
  res.status(201).json({
    success: true,
    data: createdSeats,
    error: null,
    message: 'Seats created successfully',
  });
});
