import express from 'express';
import {
  createTheater,
  getAllTheaters,
  getSingleTheater,
  addMovieToTheater,
} from '../../controllers/theaterController.js';

const theaterRouter = express.Router();
theaterRouter.post('/', createTheater);
theaterRouter.get('/', getAllTheaters);
theaterRouter.get('/:id', getSingleTheater);
theaterRouter.patch('/:id/movies', addMovieToTheater);

export default theaterRouter;
