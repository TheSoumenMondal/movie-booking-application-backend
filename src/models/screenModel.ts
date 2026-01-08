import mongoose, { Document } from 'mongoose';

export type ScreenType = '2D' | '3D' | 'IMAX';

export interface IScreenSchema extends Document {
  theaterId: mongoose.Types.ObjectId;
  screenType: ScreenType;
}

const screenSchema = new mongoose.Schema<IScreenSchema>(
  {
    theaterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Theater',
      required: true,
    },
    screenType: {
      type: String,
      enum: ['2D', '3D', 'IMAX'],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const ScreenModel = mongoose.model<IScreenSchema>('Screen', screenSchema);

export default ScreenModel;
