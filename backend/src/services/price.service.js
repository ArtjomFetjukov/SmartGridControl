import { PriceHistory } from '../config/database.js';
import { logger } from '../utils/logger.js';

export async function fetchCurrentPrice() {
  try {
    const hour = new Date().getHours();
    const price = Number((80 + Math.sin(hour / 24 * Math.PI * 2) * 55 + Math.random() * 20).toFixed(2));
    const row = await PriceHistory.create({ priceEurMwh: price, measuredAt: new Date(), source: 'mock-elering' });
    return row;
  } catch (error) {
    logger.error({ error: error.message }, 'price api failed');
    const latest = await PriceHistory.findOne({ order: [['measuredAt', 'DESC']] });
    if (!latest) throw Object.assign(new Error('No price data available'), { status: 503 });
    return latest;
  }
}

export async function getForecast24h() {
  const now = new Date();
  return Array.from({ length: 24 }, (_, i) => {
    const date = new Date(now.getTime() + i * 3600_000);
    const priceEurMwh = Number((85 + Math.sin((date.getHours()) / 24 * Math.PI * 2) * 60 + Math.random() * 10).toFixed(2));
    return { time: date.toISOString(), priceEurMwh };
  });
}
