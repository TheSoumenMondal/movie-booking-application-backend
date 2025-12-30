import PersonModel from '../models/personModel.js';
import type { CreatePersonDataType } from '../validator/personValidator.js';

class PersonRespository {
  async createPerson(data: CreatePersonDataType) {
    const person = await PersonModel.create({
      name: data.name,
      bio: data.bio,
      roles: data.roles,
      dateOfBirth: data.dateOfBirth,
      nationality: data.nationality,
      profileImageUrl: data.profileImageUrl,
    });
    return person;
  }
}

export default PersonRespository;
