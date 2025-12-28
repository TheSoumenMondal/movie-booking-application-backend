import User, { type IUserSchemaType } from '../models/userModel.js';
import type { CreateUserInputType } from '../validator/userValidator.js';

class UserRepository {
  async findUserByEmail(email: string): Promise<IUserSchemaType | null> {
    const user = await User.findOne({ email });
    return user;
  }
  async createUser(userData: CreateUserInputType): Promise<IUserSchemaType> {
    const user = await User.create(userData);
    return user;
  }
}

export default UserRepository;
