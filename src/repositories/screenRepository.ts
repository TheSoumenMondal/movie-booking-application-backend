import ValidationError from '../errors/ValidationError.js';
import ScreenModel from '../models/screenModel.js';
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
}

export default ScreenRepository;
