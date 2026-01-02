import express from 'express';
import {
  createTheater,
  getAllTheaters,
  getSingleTheater,
} from '../../controllers/theaterController.js';

const theaterRouter = express.Router();
theaterRouter.post('/', createTheater);
theaterRouter.get('/', getAllTheaters);
theaterRouter.get('/:id', getSingleTheater);

export default theaterRouter;
