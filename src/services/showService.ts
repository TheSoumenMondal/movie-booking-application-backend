import ValidationError from '../errors/ValidationError.js';
import type MovieRepository from '../repositories/movieRepository.js';
import type ScreenRepository from '../repositories/screenRepository.js';
import type ShowRepository from '../repositories/showRepository.js';
import type TheaterRepository from '../repositories/theatorRepository.js';
import type {
  createShowDataValidationType,
  updateShowDataValidationType,
} from '../validator/showValidator.js';

class ShowService {
  showRepository: ShowRepository;
  movieRepository: MovieRepository;
  theaterRepository: TheaterRepository;
  screenRepository: ScreenRepository;

  constructor(
    showRepository: ShowRepository,
    movieRepository: MovieRepository,
    theaterRepository: TheaterRepository,
    screenRepository: ScreenRepository,
  ) {
    this.showRepository = showRepository;
    this.movieRepository = movieRepository;
    this.theaterRepository = theaterRepository;
    this.screenRepository = screenRepository;
  }

  async createShow(data: createShowDataValidationType) {
    const movie = await this.movieRepository.getMovieById(data.movieId);
    if (!movie) throw new ValidationError('Invalid movie id.');
    const theater = await this.theaterRepository.getSingleTheater(data.theaterId);
    if (!theater) throw new ValidationError('Invalid theater id.');
    const screen = await this.screenRepository.getScreenById(data.screenId, data.theaterId);
    if (!screen) {
      throw new ValidationError('Invalid screen id for the given theater.');
    }
    if (new Date(data.endTime) <= new Date(data.startTime)) {
      throw new ValidationError('Show end time must be after start time.');
    }
    const overlap = await this.showRepository.hasOverlappingShow(
      data.screenId,
      new Date(data.startTime),
      new Date(data.endTime),
    );

    if (overlap) {
      throw new ValidationError('Screen already has a show during this time.');
    }
    return (await this.showRepository.createShow(data)).populate('movieId screenId theaterId');
  }

  async getShowDetailsById(showId: string) {
    return this.showRepository.getShowDetailsById(showId);
  }

  async getAllShowsForATheater(theaterId: string) {
    if (!theaterId || !theaterId.trim()) {
      throw new ValidationError('Theater id is required');
    }
    const theater = await this.theaterRepository.getSingleTheater(theaterId);
    if (!theater) {
      throw new ValidationError('Invalid theater id.');
    }
    return this.showRepository.getAllShowsForATheater(theaterId);
  }

  async updateShow(showId: string, updatedData: updateShowDataValidationType) {
    if (updatedData.startTime && updatedData.endTime) {
      if (new Date(updatedData.endTime) <= new Date(updatedData.startTime)) {
        throw new ValidationError('Show end time must be after start time.');
      }
    }
    return this.showRepository.updateShow(showId, updatedData);
  }

  async deleteShow(showId: string) {
    return this.showRepository.deleteShow(showId);
  }
}

export default ShowService;
