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

  async getScreenById(id: string) {
    const screen = await this.screenRepository.getScreenById(id);
    return screen;
  }

  async updateScreen(id: string, updateData: UpdateScreenData) {
    const screen = await this.screenRepository.updateScreen(id, updateData);
    return screen;
  }

  async deleteScreen(id: string) {
    await this.screenRepository.deleteScreen(id);
  }
}

export default ScreenService;
