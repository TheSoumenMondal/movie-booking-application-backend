import dotenv from 'dotenv';
dotenv.config();

const process = globalThis.process;

const serverConfig = {
  PORT: process.env.PORT,
  DB_URL: process.env.DB_URL,
};

export default serverConfig;
