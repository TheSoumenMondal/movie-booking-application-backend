import express from 'express';
import { createScreen, getScreenById, updateScreen } from '../../controllers/screenController.js';

const screenRouter = express.Router();
screenRouter.post('/', createScreen);
screenRouter.get('/:id', getScreenById);
screenRouter.patch('/:id', updateScreen);

export default screenRouter;
