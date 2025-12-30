import mongoose from 'mongoose';

export const convertToMongooseId = (id: string) => {
  return new mongoose.Types.ObjectId(id);
};
