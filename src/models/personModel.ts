import mongoose, { Document } from 'mongoose';

export type RoleType = 'ACTOR' | 'DIRECTOR' | 'PRODUCER';

export interface IPersonSchema extends Document {
  name: string;
  bio: string;
  profileImageUrl: string;
  roles: RoleType[];
  dateOfBirth: Date;
  nationality: string;
}

const personSchema = new mongoose.Schema<IPersonSchema>(
  {
    name: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      required: true,
    },
    profileImageUrl: {
      type: String,
      required: true,
    },
    roles: {
      type: [String],
      enum: ['ACTOR', 'DIRECTOR', 'PRODUCER'],
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    nationality: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const PersonModel = mongoose.model<IPersonSchema>('Person', personSchema);
export default PersonModel;
