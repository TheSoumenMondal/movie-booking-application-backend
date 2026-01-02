import type TheaterRepository from '../repositories/theatorRepository.js';
import type { CreateTheaterInput } from '../validator/theaterValidator.js';

class TheaterService {
  public theaterRepository: TheaterRepository;
  constructor(theaterRepository: TheaterRepository) {
    this.theaterRepository = theaterRepository;
  }
  async createTheater(theaterData: CreateTheaterInput) {
    const theater = await this.theaterRepository.createTheater(theaterData);
    return theater;
  }
  async getAllTheaters() {
    const theaters = await this.theaterRepository.getAllTheaters();
    return theaters;
  }
  async getSingleTheater(theaterId: string) {
    const theater = await this.theaterRepository.getSingleTheater(theaterId);
    return theater;
  }
}

export default TheaterService;
