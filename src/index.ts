import app from './app.js';
import connectToDatabase from './config/db.js';
import serverConfig from './config/serverConfig.js';

const startServer = async () => {
  await connectToDatabase();
  app.listen(serverConfig.PORT, () => {
    console.log(`Server is running on port ${serverConfig.PORT}`);
  });
};

startServer();
