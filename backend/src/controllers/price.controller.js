import { fetchCurrentPrice, getForecast24h } from '../services/price.service.js';
import { runAutomationForUser } from '../services/device.service.js';

export async function currentPrice(req, res, next) {
  try {
    const price = await fetchCurrentPrice();
    const changes = await runAutomationForUser(req.user.id, price.priceEurMwh);
    res.json({ price, automationChanges: changes });
  } catch (e) { next(e); }
}
export async function forecast(req, res, next) {
  try { res.json(await getForecast24h()); } catch (e) { next(e); }
}
