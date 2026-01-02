import { StatusCodes } from 'http-status-codes';
import ValidationError from '../errors/ValidationError.js';
import TheaterRepository from '../repositories/theatorRepository.js';
import TheaterService from '../services/theaterService.js';
import asyncHandler from '../utils/asyncHandler.js';
import {
  addMovieToTheaterSchema,
  createTheaterSchema,
  updateTheaterSchema,
} from '../validator/theaterValidator.js';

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

export const updateTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  if (!theaterId) {
    throw new ValidationError('Theater ID is required');
  }
  const body = req.body;
  const theaterData = updateTheaterSchema.safeParse(body);
  if (!theaterData.success) {
    throw new ValidationError('Invalid theater data');
  }
  const theater = await theaterService.updateTheater(theaterId, theaterData.data);
  res.status(StatusCodes.OK).json({
    success: true,
    data: theater,
    message: 'Theater updated successfully',
    error: null,
  });
});

export const deleteTheater = asyncHandler(async (req, res) => {
  const theaterId = req.params.id;
  if (!theaterId) {
    throw new ValidationError('Theater ID is required');
  }
  const theater = await theaterService.deleteTheater(theaterId);
  res.status(StatusCodes.OK).json({
    success: true,
    data: theater,
    message: 'Theater deleted successfully',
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

export const addMovieToTheater = asyncHandler(async (req, res) => {
  const data = req.body;
  const parsedData = addMovieToTheaterSchema.safeParse(data);
  if (!parsedData.success) {
    throw new ValidationError('Invalid movie IDs');
  }
  const { moviesPlaying } = parsedData.data;
  const theaterId = req.params.id;
  if (!theaterId) {
    throw new ValidationError('Theater ID is required');
  }
  const result = await theaterService.addMoviesToTheater(theaterId, moviesPlaying);
  res.status(StatusCodes.OK).json({
    success: true,
    data: result,
    message: 'Movies added to theater successfully',
    error: null,
  });
});

export const removeMovieFromTheater = asyncHandler(async (req, res) => {
  const data = req.body;
  const parsedData = addMovieToTheaterSchema.safeParse(data);
  if (!parsedData.success) {
    throw new ValidationError('Invalid movie IDs');
  }
  const { moviesPlaying } = parsedData.data;
  const theaterId = req.params.id;
  if (!theaterId) {
    throw new ValidationError('Theater ID is required');
  }
  const result = await theaterService.removeMoviesFromTheater(theaterId, moviesPlaying);
  res.status(StatusCodes.OK).json({
    success: true,
    data: result,
    message: 'Movies removed from theater successfully',
    error: null,
  });
});
