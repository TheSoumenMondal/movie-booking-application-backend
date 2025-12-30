import express from 'express';
import { createPerson } from '../../controllers/personController.js';
const personRouter = express.Router();

personRouter.post('/', createPerson);

export default personRouter;
