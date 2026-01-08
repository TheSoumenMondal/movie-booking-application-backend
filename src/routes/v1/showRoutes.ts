import express from 'express';
import { createShow } from '../../controllers/showController.js';

const showRouter = express.Router();

showRouter.post('/', createShow);

export default showRouter;
