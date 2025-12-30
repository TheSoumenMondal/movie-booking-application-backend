import express from 'express';
import { createMovie, getMovies, updateMovie } from '../../controllers/movieController.js';

const movieRouter = express.Router();

movieRouter.post('/', createMovie);
movieRouter.get('/', getMovies);
movieRouter.patch('/:id', updateMovie);

export default movieRouter;
