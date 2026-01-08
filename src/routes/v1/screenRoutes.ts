import express from 'express';
import {
  createScreen,
  deleteScreen,
  getAllScreensByTheaterId,
  getScreenById,
  updateScreen,
} from '../../controllers/screenController.js';

const screenRouter = express.Router();
screenRouter.post('/', createScreen);
screenRouter.get('/:id', getScreenById);
screenRouter.patch('/:id', updateScreen);
screenRouter.delete('/:id', deleteScreen);
screenRouter.get('/', getAllScreensByTheaterId);

export default screenRouter;
