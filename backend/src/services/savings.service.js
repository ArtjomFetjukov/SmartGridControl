import { DeviceLog } from '../config/database.js';
import { env } from '../config/env.js';

export function calculateSavings({ fixedPriceEurKwh, actualPriceEurMwh, consumptionKwh }) {
  const actualPriceEurKwh = actualPriceEurMwh / 1000;
  const fixedCost = fixedPriceEurKwh * consumptionKwh;
  const actualCost = actualPriceEurKwh * consumptionKwh;
  const saved = fixedCost - actualCost;
  const percent = fixedCost === 0 ? 0 : (saved / fixedCost) * 100;
  return {
    fixedCost: Number(fixedCost.toFixed(5)),
    actualCost: Number(actualCost.toFixed(5)),
    saved: Number(saved.toFixed(5)),
    percent: Number(percent.toFixed(5))
  };
}

export async function getSavingsReport(userId) {
  const commandCount = await DeviceLog.count({ where: { UserId: userId, command: 'TURN_OFF' } });
  const consumptionAvoidedKwh = commandCount * 0.7;
  return calculateSavings({ fixedPriceEurKwh: env.fixedPriceEurKwh, actualPriceEurMwh: 95, consumptionKwh: consumptionAvoidedKwh });
}
