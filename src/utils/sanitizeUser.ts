import type { IUserSchemaType } from '../models/userModel.js';

const sanitizeUser = (user: IUserSchemaType) => {
  const userObj = user.toObject();
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  const { password, __v, ...sanitizedUser } = userObj;
  return sanitizedUser;
};

export default sanitizeUser;
