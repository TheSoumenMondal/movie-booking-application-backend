import ValidationError from '../errors/ValidationError.js';
import type MovieRepository from '../repositories/movieRepository.js';
import type { CreateMovieDataType } from '../validator/movieValidator.js';

class MovieService {
  public movieRepository: MovieRepository;
  constructor(movieRepository: MovieRepository) {
    this.movieRepository = movieRepository;
  }
  async createMovie(data: CreateMovieDataType) {
    if (
      !data.title ||
      !data.description ||
      !data.casts ||
      data.casts.length === 0 ||
      !data.posterUrl
    ) {
      throw new ValidationError('Missing required movie data');
    }
    return this.movieRepository.createMovie(data);
  }
}

export default MovieService;
