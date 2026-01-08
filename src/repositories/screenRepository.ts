import ValidationError from '../errors/ValidationError.js';
import ScreenModel from '../models/screenModel.js';
import { convertToMongooseId } from '../utils/mongoose.js';
import type { CreateScreenData } from '../validator/screenValidator.js';

class ScreenRepository {
  async createScreen(data: CreateScreenData) {
    const existingScreen = await ScreenModel.findOne({
      theaterId: data.theaterId,
      screenType: data.screenType,
    });
    if (existingScreen) {
      throw new ValidationError('Screen of this type already exists in the theater');
    }
    const screen = await ScreenModel.create(data);
    return screen;
  }
  async getScreenById(id: string) {
    const screen = await ScreenModel.findById(convertToMongooseId(id));
    if (!screen) {
      throw new ValidationError('Screen not found');
    }
    return screen;
  }
}

export default ScreenRepository;
