import express from 'express';
import {
  createShow,
  getAllShows,
  getShowDetailsById,
  updateShow,
} from '../../controllers/showController.js';

const showRouter = express.Router();

showRouter.post('/', createShow);
showRouter.get('/:id', getShowDetailsById);
showRouter.get('/', getAllShows);
showRouter.patch('/:id', updateShow);

export default showRouter;
