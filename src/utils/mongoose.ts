import mongoose from 'mongoose';

export const convertToMongooseId = (id: string) => {
  return new mongoose.Types.ObjectId(id);
};

export const checkValidMongooseId = (id: string) => {
  return mongoose.Types.ObjectId.isValid(id);
};
