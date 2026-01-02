import express from 'express';
import { createTheater, getAllTheaters } from '../../controllers/theaterController.js';

const theaterRouter = express.Router();
theaterRouter.post('/', createTheater);
theaterRouter.get('/', getAllTheaters);

export default theaterRouter;
