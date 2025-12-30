import express from 'express';
import { createMovie, getMovies } from '../../controllers/movieController.js';

const movieRouter = express.Router();

movieRouter.post('/', createMovie);
movieRouter.get('/', getMovies);

export default movieRouter;
