import { StatusCodes } from 'http-status-codes';
import BaseError from './BaseError.js';

class ValidationError extends BaseError {
  constructor(message: string) {
    super(StatusCodes.BAD_REQUEST, message, 'ValidationError');
  }
}

export default ValidationError;
