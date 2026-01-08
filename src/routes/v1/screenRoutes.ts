import express from 'express';
import { createScreen } from '../../controllers/screenController.js';

const screenRouter = express.Router();
screenRouter.post('/', createScreen);

export default screenRouter;
