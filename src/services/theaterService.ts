import type TheaterRepository from '../repositories/theatorRepository.js';
import type { CreateTheaterInput, UpdateTheaterInput } from '../validator/theaterValidator.js';

class TheaterService {
  public theaterRepository: TheaterRepository;
  constructor(theaterRepository: TheaterRepository) {
    this.theaterRepository = theaterRepository;
  }
  async createTheater(theaterData: CreateTheaterInput) {
    const theater = await this.theaterRepository.createTheater(theaterData);
    return theater;
  }
  async updateTheater(theaterId: string, theaterData: UpdateTheaterInput) {
    const theater = await this.theaterRepository.updateTheater(theaterId, theaterData);
    return theater;
  }
  async deleteTheater(theaterId: string) {
    const theater = await this.theaterRepository.deleteTheater(theaterId);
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
  async addMoviesToTheater(theaterId: string, movieIds: string[]) {
    const result = await this.theaterRepository.addMoviesToTheater(theaterId, movieIds);
    return result;
  }
  async removeMoviesFromTheater(theaterId: string, movieIds: string[]) {
    const result = await this.theaterRepository.removeMoviesFromTheater(theaterId, movieIds);
    return result;
  }
}

export default TheaterService;
