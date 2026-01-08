import mongoose, { Document } from 'mongoose';

export interface IShowSchema extends Document {
  movieId: mongoose.Types.ObjectId;
  screenId: mongoose.Types.ObjectId;
  theaterId: mongoose.Types.ObjectId;
  startTime: Date;
  endTime: Date;
}

const showSchema = new mongoose.Schema<IShowSchema>(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie',
      required: true,
    },
    screenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Screen',
      required: true,
    },
    theaterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Theater',
      required: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Show = mongoose.model<IShowSchema>('Show', showSchema);

export default Show;
