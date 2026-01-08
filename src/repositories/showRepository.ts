import ValidationError from '../errors/ValidationError.js';
import Show, { type IShowSchema } from '../models/showModel.js';
import { convertToMongooseId } from '../utils/mongoose.js';
import type {
  createShowDataValidationType,
  updateShowDataValidationType,
} from '../validator/showValidator.js';

class ShowRepository {
  async hasOverlappingShow(screenId: string, startTime: Date, endTime: Date): Promise<boolean> {
    const overlappingShow = await Show.findOne({
      screenId: screenId,
      $or: [
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime },
        },
        {
          startTime: { $gte: startTime, $lt: endTime },
        },
        {
          endTime: { $gt: startTime, $lte: endTime },
        },
      ],
    });
    return overlappingShow !== null;
  }

  async createShow(data: createShowDataValidationType): Promise<IShowSchema> {
    const show = await Show.findOne({
      theaterId: data.theaterId,
      screenId: data.screenId,
      movieId: data.movieId,
      startTime: data.startTime,
      endTime: data.endTime,
    });
    if (show) {
      throw new ValidationError('Show with the same details already exists.');
    }
    const newShow = await Show.create(data);
    return newShow.populate('movieId screenId theaterId');
  }

  async getShowDetailsById(showId: string) {
    const show = await Show.findById(convertToMongooseId(showId)).populate(
      'movieId screenId theaterId',
    );
    if (!show) {
      throw new ValidationError('Show not found');
    }
    return show;
  }

  async getAllShowsForATheater(theaterId: string) {
    const shows = await Show.find({ theaterId }).populate('movieId screenId theaterId');
    return shows;
  }

  async updateShow(showId: string, updatedData: updateShowDataValidationType) {
    const newShowData = await Show.findByIdAndUpdate(
      convertToMongooseId(showId),
      { ...updatedData },
      { new: true },
    ).populate('movieId screenId theaterId');
    if (!newShowData) {
      throw new ValidationError('Show not found');
    }
    return newShowData;
  }

  async deleteShow(showId: string) {
    const deletedShow = await Show.findByIdAndDelete(convertToMongooseId(showId));
    if (!deletedShow) {
      throw new ValidationError('Show not found');
    }
    return deletedShow;
  }
}

export default ShowRepository;
