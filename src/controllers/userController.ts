import type { Request, Response } from 'express';
import { createUserSchema } from '../validator/userValidator.js';
import ValidationError from '../errors/ValidationError.js';
import asyncHandler from '../utils/asyncHandler.js';
import UserService from '../services/userService.js';
import UserRepository from '../repositories/userRepository.js';
import { StatusCodes } from 'http-status-codes';

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const body = req.body;
  const result = createUserSchema.safeParse(body);
  if (!result.success) {
    throw new ValidationError('Invalid user data');
  }
  const userData = result.data;
  const user = await userService.createUser(userData);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: user,
    message: 'User created successfully',
    error: null,
  });
});
