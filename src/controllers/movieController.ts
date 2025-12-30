import type { Request, Response } from 'express';
import { createMovieSchema } from '../validator/movieValidator.js';
import ValidationError from '../errors/ValidationError.js';
import MovieRepository from '../repositories/movieRepository.js';
import MovieService from '../services/movieService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { StatusCodes } from 'http-status-codes';

const movieRepository = new MovieRepository();
const movieService = new MovieService(movieRepository);

export const createMovie = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body;
  const parsedData = createMovieSchema.safeParse(data);

  if (!parsedData.success) {
    throw new ValidationError('Invalid movie data');
  }

  const newMovie = await movieService.createMovie(parsedData.data);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: newMovie,
    message: 'Movie added successfully',
    error: null,
  });
});

export default { createMovie };
