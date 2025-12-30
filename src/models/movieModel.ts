import mongoose, { Document } from 'mongoose';
import type { IPersonSchema } from './personModel.js';

export type ReleaseStatus = 'RELEASED' | 'UNRELEASED' | 'BLOCKED' | 'COMING_SOON';

export interface IMovieSchema extends Document {
  title: string;
  description: string;
  casts: mongoose.Types.ObjectId[] | IPersonSchema[];
  trailerUrl: string;
  director: mongoose.Types.ObjectId | IPersonSchema;
  releaseDate: Date;
  duration: number;
  languages: string[];
  genres: string[];
  releaseStatus: ReleaseStatus;
  posterUrl: string;
}

const movieSchema = new mongoose.Schema<IMovieSchema>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    casts: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Person',
        },
      ],
      required: true,
    },
    trailerUrl: {
      type: String,
      required: true,
    },
    director: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Person',
      required: true,
    },
    releaseDate: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    languages: {
      type: [String],
      required: true,
    },
    genres: {
      type: [String],
      required: true,
    },
    releaseStatus: {
      type: String,
      enum: ['RELEASED', 'UNRELEASED', 'BLOCKED', 'COMING_SOON'],
      required: true,
      default: 'UNRELEASED',
    },
    posterUrl: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const MovieModel = mongoose.model<IMovieSchema>('Movie', movieSchema);

export default MovieModel;
