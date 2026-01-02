import mongoose, { Document } from 'mongoose';

export interface ITheaterSchema extends Document {
  name: string;
  description: string;
  city: string;
  pincode: number;
  address: string;
  moviesPlaying?: mongoose.Types.ObjectId[];
  numberOfScreens: number;
}

const theaterSchema = new mongoose.Schema<ITheaterSchema>({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  city: {
    type: String,
    required: true,
  },
  pincode: {
    type: Number,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  moviesPlaying: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Movie',
      },
    ],
  },
  numberOfScreens: {
    type: Number,
    required: true,
  },
});

const TheaterModel = mongoose.model<ITheaterSchema>('Theater', theaterSchema);

export default TheaterModel;
