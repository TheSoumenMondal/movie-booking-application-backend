import type { Request, Response } from 'express';
import { createMovieSchema, updateMovieSchema } from '../validator/movieValidator.js';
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

export const getMovies = asyncHandler(async (req, res) => {
  const id = req.query.id;
  if (typeof id !== 'string' || id.trim() === '') {
    const movies = await movieService.getMovie();
    res.status(StatusCodes.OK).json({
      success: true,
      data: movies,
      message: 'Movies fetched successfully',
      error: null,
    });
    return;
  }
  const movie = await movieService.getMovie(id);
  res.status(StatusCodes.OK).json({
    success: true,
    data: movie,
    message: 'Movie fetched successfully',
    error: null,
  });
});

export const updateMovie = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const parsedData = updateMovieSchema.safeParse(data);
  if (!parsedData.success) {
    throw new ValidationError('Invalid movie data');
  }
  if (!id || id.trim() === '') {
    throw new ValidationError('Movie ID is required');
  }
  const updatedMovie = await movieService.updateMovie(id, parsedData.data);
  res.status(StatusCodes.OK).json({
    success: true,
    data: updatedMovie,
    message: 'Movie updated successfully',
    error: null,
  });
});

export const deleteMovie = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!id || id.trim() === '') {
    throw new ValidationError('Movie ID is required');
  }
  await movieService.deleteMovie(id);
  res.status(StatusCodes.OK).json({
    success: true,
    data: null,
    message: 'Movie deleted successfully',
    error: null,
  });
});
