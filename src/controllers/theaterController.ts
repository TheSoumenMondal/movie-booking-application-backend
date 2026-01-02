import { StatusCodes } from 'http-status-codes';
import ValidationError from '../errors/ValidationError.js';
import TheaterRepository from '../repositories/theatorRepository.js';
import TheaterService from '../services/theaterService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createTheaterSchema } from '../validator/theaterValidator.js';

const theaterRepository = new TheaterRepository();
const theaterService = new TheaterService(theaterRepository);

export const createTheater = asyncHandler(async (req, res) => {
  const body = req.body;
  const theaterData = createTheaterSchema.safeParse(body);
  if (!theaterData.success) {
    throw new ValidationError('Invalid theater data');
  }
  const theater = await theaterService.createTheater(theaterData.data);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: theater,
    message: 'Theater created successfully',
    error: null,
  });
});
