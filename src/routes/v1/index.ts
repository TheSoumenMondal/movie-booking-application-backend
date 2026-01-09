import express from 'express';
import userRouter from './userRoutes.js';
import movieRouter from './movieRoutes.js';
import personRouter from './personRoutes.js';
import theaterRouter from './theaterRoutes.js';
import screenRouter from './screenRoutes.js';
import showRouter from './showRoutes.js';
import seatRouter from './seatRoutes.js';

const v1Router = express.Router();

v1Router.use('/users', userRouter);

v1Router.use('/persons', personRouter);

v1Router.use('/movies', movieRouter);

v1Router.use('/theaters', theaterRouter);

v1Router.use('/screens', screenRouter);

v1Router.use('/shows', showRouter);

v1Router.use('/seats', seatRouter);

export default v1Router;
