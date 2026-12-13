import app from './app.js';
import { connectDatabase } from './config/db.js';
import { config } from './config/env.js';

const server = app.listen(config.port, '127.0.0.1', () => {
  console.info(`API listening at http://127.0.0.1:${config.port}`);
  connectDatabase().catch((error) => {
    console.error(`MongoDB connection failed: ${error.message}`);
  });
});

function shutdown(signal) {
  console.info(`${signal} received. Closing API server.`);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
