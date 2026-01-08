import express from 'express';
import { createShow, getShowDetailsById } from '../../controllers/showController.js';

const showRouter = express.Router();

showRouter.post('/', createShow);
showRouter.get('/:id', getShowDetailsById);

export default showRouter;
