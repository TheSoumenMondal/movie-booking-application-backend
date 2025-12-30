import ValidationError from '../errors/ValidationError.js';
import type MovieRepository from '../repositories/movieRepository.js';
import { checkValidMongooseId } from '../utils/mongoose.js';
import type { CreateMovieDataType, UpdateMovieDataType } from '../validator/movieValidator.js';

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

  async getMovie(id?: string) {
    if (!id) {
      return this.movieRepository.getAllMovies();
    }
    if (!checkValidMongooseId(id)) {
      throw new ValidationError('Invalid movie ID');
    }
    return this.movieRepository.getMovieById(id);
  }

  async updateMovie(id: string, data: UpdateMovieDataType) {
    if (!id || !checkValidMongooseId(id)) {
      throw new ValidationError('Invalid movie ID');
    }
    return this.movieRepository.updateMovie(id, data);
  }

  async deleteMovie(id: string) {
    if (!id || !checkValidMongooseId(id)) {
      throw new ValidationError('Invalid movie ID');
    }
    return this.movieRepository.deleteMovie(id);
  }
}

export default MovieService;
