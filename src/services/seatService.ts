import type SeatRepository from '../repositories/seatRepository.js';
import type { createSeatDataValidationType } from '../validator/seatValidator.js';

class SeatService {
  seatRepository: SeatRepository;

  constructor(seatRepository: SeatRepository) {
    this.seatRepository = seatRepository;
  }

  async createSeatsForAScreen(screenId: string, seatsData: createSeatDataValidationType) {
    return this.seatRepository.createSeatsForAScreen(screenId, seatsData);
  }

  async getSeatsByScreenId(screenId: string) {
    return this.seatRepository.getSeatsByScreenId(screenId);
  }
}

export default SeatService;
