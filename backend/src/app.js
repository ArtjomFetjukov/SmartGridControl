import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import pinoHttp from 'pino-http';
import { Server } from 'socket.io';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import authRoutes from './routes/auth.routes.js';
import deviceRoutes from './routes/device.routes.js';
import priceRoutes from './routes/price.routes.js';
import reportRoutes from './routes/report.routes.js';
import userRoutes from './routes/user.routes.js';
import metricsRoutes from './routes/metrics.routes.js';
import { fetchCurrentPrice } from './services/price.service.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin, credentials: true }));
  app.use(express.json());
  app.use(pinoHttp({ logger }));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 500 }));
  app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'smart-grid-backend' }));
  app.use('/api/auth', authRoutes);
  app.use('/api/devices', deviceRoutes);
  app.use('/api/prices', priceRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/users', userRoutes);
  app.use('/metrics', metricsRoutes);
  app.use((err, req, res, next) => {
    req.log?.error({ err: err.message }, 'request failed');
    res.status(err.status || 500).json({ message: err.status ? err.message : 'Unexpected server error' });
  });
  return app;
}

export function attachSockets(server) {
  const io = new Server(server, { cors: { origin: env.corsOrigin } });
  setInterval(async () => {
    try {
      const price = await fetchCurrentPrice();
      io.emit('price:update', { priceEurMwh: price.priceEurMwh, measuredAt: price.measuredAt });
    } catch (error) {
      logger.error({ error: error.message }, 'socket price update failed');
    }
  }, 30000);
  return io;
}
