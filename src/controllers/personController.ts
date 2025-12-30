import { StatusCodes } from 'http-status-codes';
import ValidationError from '../errors/ValidationError.js';
import PersonRespository from '../repositories/personRepository.js';
import PersonService from '../services/personService.js';
import asynHandler from '../utils/asyncHandler.js';
import { createPersonSchema } from '../validator/personValidator.js';

const personRepository = new PersonRespository();
const personService = new PersonService(personRepository);

export const createPerson = asynHandler(async (req, res) => {
  const body = req.body;
  const data = createPersonSchema.safeParse(body);
  if (!data.success) {
    throw new ValidationError('Invalid person data');
  }
  const personData = data.data;
  const person = await personService.createPerson(personData);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: person,
    message: 'Person created successfully',
    error: null,
  });
});
