import { StatusCodes } from 'http-status-codes';
import ValidationError from '../errors/ValidationError.js';
import MovieRepository from '../repositories/movieRepository.js';
import ScreenRepository from '../repositories/screenRepository.js';
import ShowRepository from '../repositories/showRepository.js';
import TheaterRepository from '../repositories/theatorRepository.js';
import ShowService from '../services/showService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createShowDataValidator, updateShowDataValidator } from '../validator/showValidator.js';

const showRepository = new ShowRepository();
const movieRepository = new MovieRepository();
const theaterRepository = new TheaterRepository();
const screenRepository = new ScreenRepository();
const showService = new ShowService(
  showRepository,
  movieRepository,
  theaterRepository,
  screenRepository,
);

export const createShow = asyncHandler(async (req, res) => {
  const data = req.body;
  const parsedData = createShowDataValidator.safeParse(data);
  if (!parsedData.success) {
    throw new ValidationError('Invalid show data');
  }
  const show = await showService.createShow(parsedData.data);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: show,
    error: null,
    message: 'Show created successfully',
  });
});

export const getShowDetailsById = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Show id is required');
  }
  const show = await showService.getShowDetailsById(id);
  res.status(StatusCodes.OK).json({
    success: true,
    data: show,
    error: null,
    message: 'Show fetched successfully',
  });
});

export const getAllShows = asyncHandler(async (req, res) => {
  const theaterId = req.query.theaterId;

  const theaterIdString = theaterId?.toString() ?? '';
  if (!theaterId || (typeof theaterId === 'string' && !theaterId.trim())) {
    throw new ValidationError('Theater id is not valid.');
  }
  const shows = await showService.getAllShowsForATheater(theaterIdString);
  res.status(StatusCodes.OK).json({
    success: true,
    data: shows,
    error: null,
    message: 'Shows fetched successfully',
  });
});

export const updateShow = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Show id is required');
  }
  const data = req.body;
  const parsedData = updateShowDataValidator.safeParse(data);
  if (!parsedData.success) {
    throw new ValidationError('Invalid show data');
  }
  const show = await showService.updateShow(id, parsedData.data);
  res.status(StatusCodes.OK).json({
    success: true,
    data: show,
    error: null,
    message: 'Show updated successfully',
  });
});

export const deleteShow = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Show id is required');
  }
  const show = await showService.deleteShow(id);
  res.status(StatusCodes.OK).json({
    success: true,
    data: show,
    error: null,
    message: 'Show deleted successfully',
  });
});
