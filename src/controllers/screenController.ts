import { StatusCodes } from 'http-status-codes';
import ValidationError from '../errors/ValidationError.js';
import ScreenRepository from '../repositories/screenRepository.js';
import ScreenService from '../services/screenService.js';
import asyncHandler from '../utils/asyncHandler.js';
import {
  createScreenDataValidator,
  updateScreenDataValidator,
} from '../validator/screenValidator.js';

const screenRepository = new ScreenRepository();
const screenService = new ScreenService(screenRepository);

export const createScreen = asyncHandler(async (req, res) => {
  const data = req.body;
  const screenParsedData = createScreenDataValidator.safeParse(data);
  if (!screenParsedData.success) {
    throw new ValidationError('Invalid screen data');
  }
  const screen = await screenService.createScreen(screenParsedData.data);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: screen,
    error: null,
    message: 'Screen created successfully',
  });
});

export const getScreenById = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Screen id is required');
  }
  const theaterId = req.query.theaterId;
  const theaterIdString = theaterId?.toString() ?? '';
  if (!theaterId || (typeof theaterId === 'string' && !theaterId.trim())) {
    throw new ValidationError('Theater id is not valid.');
  }
  const screen = await screenService.getScreenById(id, theaterIdString);
  res.status(StatusCodes.OK).json({
    success: true,
    data: screen,
    error: null,
    message: 'Screen fetched successfully',
  });
});

export const updateScreen = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Screen id is required');
  }

  const theaterId = req.query.theaterId;
  const theaterIdString = theaterId?.toString() ?? '';
  if (!theaterId || (typeof theaterId === 'string' && !theaterId.trim())) {
    throw new ValidationError('Theater id is not valid.');
  }

  const updateData = req.body;
  if (!updateData || Object.keys(updateData).length === 0) {
    throw new ValidationError('No data provided for update');
  }
  const updateScreenParsedData = updateScreenDataValidator.safeParse(updateData);
  if (!updateScreenParsedData.success) {
    throw new ValidationError('Invalid screen update data');
  }
  const screen = await screenService.updateScreen(id, theaterIdString, updateScreenParsedData.data);
  res.status(StatusCodes.OK).json({
    success: true,
    data: screen,
    error: null,
    message: 'Screen updated successfully',
  });
});

export const deleteScreen = asyncHandler(async (req, res) => {
  const reqParams = req.params;
  const id = reqParams.id;
  if (!id || !id?.trim()) {
    throw new ValidationError('Screen id is required');
  }
  const theaterId = req.query.theaterId;
  const theaterIdString = theaterId?.toString() ?? '';
  if (!theaterId || (typeof theaterId === 'string' && !theaterId.trim())) {
    throw new ValidationError('Theater id is not valid.');
  }
  await screenService.deleteScreen(id, theaterIdString);
  res.status(StatusCodes.OK).json({
    success: true,
    data: null,
    error: null,
    message: 'Screen deleted successfully',
  });
});

export const getAllScreensByTheaterId = asyncHandler(async (req, res) => {
  const theaterId = req.query.theaterId;
  const theaterIdString = theaterId?.toString() ?? '';
  if (!theaterId || (typeof theaterId === 'string' && !theaterId.trim())) {
    throw new ValidationError('Theater id is not valid.');
  }
  const screens = await screenService.getAllScreensByTheaterId(theaterIdString);
  res.status(StatusCodes.OK).json({
    success: true,
    data: screens,
    error: null,
    message: 'Screens fetched successfully',
  });
});
