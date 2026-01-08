import express from 'express';
import {
  createScreen,
  deleteScreen,
  getScreenById,
  updateScreen,
} from '../../controllers/screenController.js';

const screenRouter = express.Router();
screenRouter.post('/', createScreen);
screenRouter.get('/:id', getScreenById);
screenRouter.patch('/:id', updateScreen);
screenRouter.delete('/:id', deleteScreen);

export default screenRouter;
