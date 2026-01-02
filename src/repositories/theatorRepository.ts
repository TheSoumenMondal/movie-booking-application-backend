import ValidationError from '../errors/ValidationError.js';
import TheaterModel from '../models/theaterModel.js';
import { convertToMongooseId } from '../utils/mongoose.js';
import type { CreateTheaterInput, UpdateTheaterInput } from '../validator/theaterValidator.js';

class TheaterRepository {
  async getAllTheaters() {
    return TheaterModel.find();
  }

  async createTheater(theaterData: CreateTheaterInput) {
    const existingTheater = await TheaterModel.findOne({
      name: theaterData.name,
      city: theaterData.city,
      address: theaterData.address,
    });

    if (existingTheater) {
      throw new ValidationError('Theater already exists');
    }
    const theater = await TheaterModel.create({
      name: theaterData.name,
      description:
        theaterData.description ?? 'This is a great place to watch your favorite movies.',
      city: theaterData.city,
      pincode: theaterData.pincode,
      address: theaterData.address,
      numberOfScreens: theaterData.numberOfScreens,
    });

    return theater;
  }

  async updateTheater(theaterId: string, theaterData: UpdateTheaterInput) {
    const theater = await TheaterModel.findByIdAndUpdate(theaterId, theaterData, {
      new: true,
    });
    if (!theater) {
      throw new ValidationError('Theater not found');
    }
    return theater;
  }

  async deleteTheater(theaterId: string) {
    const theater = await TheaterModel.findByIdAndDelete(theaterId);
    if (!theater) {
      throw new ValidationError('Theater not found');
    }
    return theater;
  }

  async getSingleTheater(theaterId: string) {
    const theater = await TheaterModel.findById(theaterId);
    if (!theater) {
      throw new ValidationError('Theater not found');
    }
    return theater;
  }

  async addMoviesToTheater(theaterId: string, movieIds: string[]) {
    const theater = await TheaterModel.findByIdAndUpdate(
      theaterId,
      {
        $addToSet: {
          moviesPlaying: {
            $each: movieIds.map((id) => convertToMongooseId(id)),
          },
        },
      },
      { new: true },
    );
    if (!theater) {
      throw new ValidationError('Theater not found');
    }
    return theater;
  }

  async removeMoviesFromTheater(theaterId: string, movieIds: string[]) {
    const theater = await TheaterModel.findByIdAndUpdate(
      theaterId,
      {
        $pull: {
          moviesPlaying: {
            $in: movieIds.map((id) => convertToMongooseId(id)),
          },
        },
      },
      { new: true },
    );
    if (!theater) {
      throw new ValidationError('Theater not found');
    }
    return theater;
  }
}

export default TheaterRepository;
