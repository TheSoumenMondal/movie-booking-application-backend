import express from 'express';
import userRouter from './userRoutes.js';
import movieRouter from './movieRoutes.js';
import personRouter from './personRoutes.js';
import theaterRouter from './theaterRoutes.js';

const v1Router = express.Router();

v1Router.use('/users', userRouter);

v1Router.use('/persons', personRouter);

v1Router.use('/movies', movieRouter);

v1Router.use('/theaters', theaterRouter);

export default v1Router;
