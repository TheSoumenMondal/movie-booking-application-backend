import app from './app.js';
import serverConfig from './config/serverConfig.js';

app.listen(serverConfig.PORT, () => {
  console.log(`Server is running on port ${serverConfig.PORT}`);
});
