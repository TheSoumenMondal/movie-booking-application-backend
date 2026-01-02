import express from 'express';
import { createTheater } from '../../controllers/theaterController.js';

const theaterRouter = express.Router();
theaterRouter.post('/', createTheater);

export default theaterRouter;
