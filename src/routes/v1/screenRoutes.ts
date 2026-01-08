import express from 'express';
import { createScreen, getScreenById } from '../../controllers/screenController.js';

const screenRouter = express.Router();
screenRouter.post('/', createScreen);
screenRouter.get('/:id', getScreenById);

export default screenRouter;
