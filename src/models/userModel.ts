import mongoose, { Document } from 'mongoose';
import { hashPassword } from '../utils/bcrypt.js';

export interface IUserSchemaType extends Document {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
}

const UserSchema = new mongoose.Schema<IUserSchemaType>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phoneNumber: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

UserSchema.pre('save', async function () {
  if (this.isModified('password')) {
    const hashed = await hashPassword(this.password);
    this.password = hashed;
  }
});

const User = mongoose.model<IUserSchemaType>('User', UserSchema);

export default User;
