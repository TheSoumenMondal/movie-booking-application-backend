import SeatModel from '../models/seatModels.js';
import type { createSeatDataValidationType } from '../validator/seatValidator.js';
import ValidationError from '../errors/ValidationError.js';

class SeatRepository {
  async createSeatsForAScreen(screenId: string, seatsData: createSeatDataValidationType) {
    const existingSeats = await SeatModel.find({
      screenId,
      seatNumber: { $in: seatsData.seatNumber },
    }).select('seatNumber');

    if (existingSeats.length > 0) {
      const existingSeatNumbers = existingSeats.map((seat) => seat.seatNumber);
      throw new ValidationError(
        `Duplicate seats found: ${existingSeatNumbers.join(', ')} already exist in this screen`,
      );
    }

    const createdSeats = await SeatModel.insertMany(
      seatsData.seatNumber.map((seatNumber) => ({
        screenId,
        seatNumber,
        seatType: seatsData.seatType,
      })),
    );

    return createdSeats;
  }

  async getSeatsByScreenId(screenId: string) {
    return SeatModel.find({
      screenId: screenId,
    });
  }
}

export default SeatRepository;
