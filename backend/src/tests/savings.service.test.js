import { calculateSavings } from '../services/savings.service.js';

test('calculates savings with 5 decimals', () => {
  expect(calculateSavings({ fixedPriceEurKwh: 0.2, actualPriceEurMwh: 100, consumptionKwh: 10 })).toEqual({
    fixedCost: 2,
    actualCost: 1,
    saved: 1,
    percent: 50
  });
});
