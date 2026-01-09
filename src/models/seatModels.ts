import mongoose, { Document } from 'mongoose';

export interface ISeatSchema extends Document {
  seatNumber: string;
  seatType: 'REGULAR' | 'PREMIUM' | 'VIP';
  screenId: mongoose.Types.ObjectId;
}

const seatSchema = new mongoose.Schema<ISeatSchema>(
  {
    seatNumber: {
      type: String,
      required: true,
    },
    seatType: {
      type: String,
      enum: ['REGULAR', 'PREMIUM', 'VIP'],
      required: true,
    },
    screenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Screen',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const SeatModel = mongoose.model<ISeatSchema>('Seat', seatSchema);

export default SeatModel;
