import ValidationError from '../errors/ValidationError.js';
import ScreenModel, { type ScreenType } from '../models/screenModel.js';
import { convertToMongooseId } from '../utils/mongoose.js';
import type { CreateScreenData, UpdateScreenData } from '../validator/screenValidator.js';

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
  async getScreenById(id: string, theaterId: string) {
    const screen = await ScreenModel.findOne({
      _id: convertToMongooseId(id),
      theaterId: convertToMongooseId(theaterId),
    });
    if (!screen) {
      throw new ValidationError('Screen not found');
    }
    return screen;
  }

  async updateScreen(id: string, theaterId: string, updateData: UpdateScreenData) {
    const existingScreen = await ScreenModel.findOne({
      theaterId: convertToMongooseId(theaterId),
      screenType: updateData.screenType as ScreenType,
      _id: { $ne: convertToMongooseId(id) },
    });
    if (existingScreen) {
      throw new ValidationError('Another screen of this type already exists in the theater');
    }

    const screen = await ScreenModel.findOneAndUpdate(
      { _id: convertToMongooseId(id), theaterId: convertToMongooseId(theaterId) },
      updateData,
      { new: true },
    );
    if (!screen) {
      throw new ValidationError('Screen not found');
    }
    return screen;
  }

  async deleteScreen(id: string, theaterId: string) {
    const screen = await ScreenModel.findOneAndDelete({
      _id: convertToMongooseId(id),
      theaterId: convertToMongooseId(theaterId),
    });
    if (!screen) {
      throw new ValidationError('Screen not found');
    }
    return screen;
  }

  async getAllScreensByTheaterId(theaterId: string) {
    const screens = await ScreenModel.find({ theaterId: convertToMongooseId(theaterId) });
    return screens;
  }
}

export default ScreenRepository;
