import MovieModel from '../models/movieModel.js';
import type { CreateMovieDataType, UpdateMovieDataType } from '../validator/movieValidator.js';
import { convertToMongooseId } from '../utils/mongoose.js';
import ValidationError from '../errors/ValidationError.js';

class MovieRepository {
  async createMovie(data: CreateMovieDataType) {
    const movie = await MovieModel.create({
      title: data.title,
      description: data.description,
      casts: data.casts.map((id) => convertToMongooseId(id)),
      posterUrl: data.posterUrl,
      releaseDate: data.releaseDate,
      director: convertToMongooseId(data.director),
      genres: data.genres,
      duration: data.duration,
      languages: data.languages,
      releaseStatus: data.releaseStatus,
      trailerUrl: data.trailerUrl,
    });
    return movie;
  }

  async getAllMovies() {
    const movies = await MovieModel.find();
    return movies;
  }

  async getMovieById(id: string) {
    const movie = await MovieModel.findById(convertToMongooseId(id));
    return movie;
  }

  async updateMovie(id: string, data: UpdateMovieDataType) {
    const updatedMovie = await MovieModel.findByIdAndUpdate(
      convertToMongooseId(id),
      {
        ...data,
        casts: data.casts ? data.casts.map((castId) => convertToMongooseId(castId)) : undefined,
        director: data.director ? convertToMongooseId(data.director) : undefined,
      },
      { new: true },
    );
    return updatedMovie;
  }

  async deleteMovie(id: string) {
    const movie = await this.getMovieById(id);
    if (!movie) {
      throw new ValidationError('Movie not found');
    }
    const deletedMovie = await MovieModel.findByIdAndDelete(convertToMongooseId(id));
    return deletedMovie;
  }
}

export default MovieRepository;
