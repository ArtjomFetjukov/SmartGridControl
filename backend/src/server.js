import http from 'http';
import { createApp, attachSockets } from './app.js';
import { initDatabase } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';

try {
  await initDatabase();
  const app = createApp();
  const server = http.createServer(app);
  attachSockets(server);
  server.listen(env.port, () => logger.info(`Backend running on port ${env.port}`));
} catch (error) {
  logger.fatal({ error: error.message }, 'system startup failed');
  process.exit(1);
}
