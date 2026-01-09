import express from 'express';
import { createSeatsForAScreen } from '../../controllers/seatController.js';

const seatRouter = express.Router();

seatRouter.post('/', createSeatsForAScreen);

export default seatRouter;
