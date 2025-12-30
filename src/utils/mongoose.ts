import mongoose from 'mongoose';

export const convertToMongooseId = (id: string) => {
  const convertedId = new mongoose.Types.ObjectId(id);
  return convertedId;
};

export const checkValidMongooseId = (id: string) => {
  const isValid = mongoose.Types.ObjectId.isValid(id);
  return isValid;
};
