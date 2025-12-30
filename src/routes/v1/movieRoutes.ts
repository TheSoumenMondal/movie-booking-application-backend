import express from 'express';
import {
  createMovie,
  deleteMovie,
  getMovies,
  updateMovie,
} from '../../controllers/movieController.js';

const movieRouter = express.Router();

movieRouter.post('/', createMovie);
movieRouter.get('/', getMovies);
movieRouter.patch('/:id', updateMovie);
movieRouter.delete('/:id', deleteMovie);

export default movieRouter;
