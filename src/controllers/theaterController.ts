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

export const getAllTheaters = asyncHandler(async (req, res) => {
  const theaters = await theaterService.getAllTheaters();
  res.status(StatusCodes.OK).json({
    success: true,
    data: theaters,
    message: 'Theaters fetched successfully',
    error: null,
  });
});

export const getSingleTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  if (!theaterId) {
    throw new ValidationError('Theater ID is required');
  }
  const theater = await theaterService.getSingleTheater(theaterId);
  res.status(StatusCodes.OK).json({
    success: true,
    data: theater,
    message: 'Theater fetched successfully',
    error: null,
  });
});
