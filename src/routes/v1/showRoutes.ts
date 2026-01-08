import express from 'express';
import { createShow, getAllShows, getShowDetailsById } from '../../controllers/showController.js';

const showRouter = express.Router();

showRouter.post('/', createShow);
showRouter.get('/:id', getShowDetailsById);
showRouter.get('/', getAllShows);

export default showRouter;
