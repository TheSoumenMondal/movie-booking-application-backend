import type ScreenRepository from '../repositories/screenRepository.js';
import type { CreateScreenData, UpdateScreenData } from '../validator/screenValidator.js';

class ScreenService {
  screenRepository: ScreenRepository;
  constructor(screenRepository: ScreenRepository) {
    this.screenRepository = screenRepository;
  }

  async createScreen(data: CreateScreenData) {
    const screen = await this.screenRepository.createScreen(data);
    return screen;
  }

  async getScreenById(id: string, theaterId: string) {
    const screen = await this.screenRepository.getScreenById(id, theaterId);
    return screen;
  }

  async updateScreen(id: string, theaterId: string, updateData: UpdateScreenData) {
    const screen = await this.screenRepository.updateScreen(id, theaterId, updateData);
    return screen;
  }

  async deleteScreen(id: string, theaterId: string) {
    await this.screenRepository.deleteScreen(id, theaterId);
  }

  async getAllScreensByTheaterId(theaterId: string) {
    const screens = await this.screenRepository.getAllScreensByTheaterId(theaterId);
    return screens;
  }
}

export default ScreenService;
