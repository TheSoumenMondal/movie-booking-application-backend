import express from 'express';
import { createMovie } from '../../controllers/movieController.js';

const movieRouter = express.Router();

movieRouter.post('/', createMovie);

export default movieRouter;
