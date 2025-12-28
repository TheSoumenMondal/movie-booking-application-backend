import mongoose from 'mongoose';
import serverConfig from './serverConfig.js';
import ValidationError from '../errors/ValidationError.js';

const connectToDatabase = async () => {
  try {
    const dbUrl = serverConfig.DB_URL;
    if (!dbUrl) {
      throw new ValidationError('Database URL is not defined');
    }
    const connection = await mongoose.connect(dbUrl);
    console.log('Connected to database with host:', connection.connection.host);
  } catch (error) {
    void error;
    throw new ValidationError('Database connection failed');
  }
};

export default connectToDatabase;
