import ValidationError from '../errors/ValidationError.js';
import type { IUserSchemaType } from '../models/userModel.js';
import type UserRepository from '../repositories/userRepository.js';
import sanitizeUser from '../utils/sanitizeUser.js';
import type { CreateUserInputType } from '../validator/userValidator.js';

class UserService {
  private userRepository: UserRepository;
  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }
  async createUser(userData: CreateUserInputType): Promise<IUserSchemaType> {
    const existingUser = await this.userRepository.findUserByEmail(userData.email);
    if (existingUser) {
      throw new ValidationError('User with this email already exists');
    }
    const user = await this.userRepository.createUser(userData);
    const sanitizedUser = sanitizeUser(user);
    return sanitizedUser;
  }
}

export default UserService;
