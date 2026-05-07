import { decideDeviceStatus } from '../services/device.service.js';

test('turns device off when price is above threshold', () => {
  expect(decideDeviceStatus(130, 100, 'ON', false, false)).toBe('OFF');
});

test('turns device on when price is below threshold', () => {
  expect(decideDeviceStatus(70, 100, 'OFF', false, false)).toBe('ON');
});

test('manual override keeps current status', () => {
  expect(decideDeviceStatus(500, 100, 'ON', true, false)).toBe('ON');
});

test('critical device keeps current status', () => {
  expect(decideDeviceStatus(500, 100, 'ON', false, true)).toBe('ON');
});
