import express from 'express';
import { createSeatsForAScreen, getSeatsByScreenId } from '../../controllers/seatController.js';

const seatRouter = express.Router();

seatRouter.post('/', createSeatsForAScreen);
seatRouter.get('/', getSeatsByScreenId);

export default seatRouter;
