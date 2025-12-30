import type PersonRespository from '../repositories/personRepository.js';
import type { CreatePersonDataType } from '../validator/personValidator.js';

class PersonService {
  public PersonRepository: PersonRespository;
  constructor(personRepository: PersonRespository) {
    this.PersonRepository = personRepository;
  }
  async createPerson(data: CreatePersonDataType) {
    return this.PersonRepository.createPerson(data);
  }
}

export default PersonService;
