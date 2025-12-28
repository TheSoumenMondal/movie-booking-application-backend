import type { NextFunction, Request, Response } from 'express';
import BaseError from '../errors/BaseError.js';
import { StatusCodes } from 'http-status-codes';

const errorHandler = (error: Error, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof BaseError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      error: error.name,
      status: error.statusCode,
    });
  } else {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'Something went wrong!',
      error: error.name,
      status: StatusCodes.INTERNAL_SERVER_ERROR,
    });
  }
  next();
};

export default errorHandler;
