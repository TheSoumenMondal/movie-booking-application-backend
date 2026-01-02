import express from 'express';
import {
  createTheater,
  getAllTheaters,
  getSingleTheater,
  addMovieToTheater,
  updateTheater,
  deleteTheater,
  removeMovieFromTheater,
} from '../../controllers/theaterController.js';

const theaterRouter = express.Router();
theaterRouter.post('/', createTheater);
theaterRouter.get('/', getAllTheaters);
theaterRouter.get('/:id', getSingleTheater);
theaterRouter.patch('/:id', updateTheater);
theaterRouter.delete('/:id', deleteTheater);
theaterRouter.patch('/:id/movies', addMovieToTheater);
theaterRouter.delete('/:id/movies', removeMovieFromTheater);

export default theaterRouter;
