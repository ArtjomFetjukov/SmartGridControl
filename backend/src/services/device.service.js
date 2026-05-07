import { Device, DeviceLog } from '../config/database.js';
import { logger } from '../utils/logger.js';

export function decideDeviceStatus(priceEurMwh, thresholdEurMwh, currentStatus, manualOverride, isCritical = false) {
  if (manualOverride || isCritical) return currentStatus || 'ON';
  if (priceEurMwh < 0) return currentStatus || 'ON';
  return priceEurMwh > thresholdEurMwh ? 'OFF' : 'ON';
}

export async function sendDeviceCommand({ device, command, userId, reason = 'manual', metadata = {} }) {
  const before = device.status;
  const after = command === 'TURN_ON' ? 'ON' : 'OFF';
  await device.update({ status: after, lastSeenAt: new Date() });
  await DeviceLog.create({ DeviceId: device.id, UserId: userId, command, statusBefore: before, statusAfter: after, reason, metadata });
  logger.info({ deviceId: device.id, command, before, after, reason }, 'device command sent');
  return device;
}

export async function runAutomationForUser(userId, priceEurMwh) {
  const devices = await Device.findAll({ where: { UserId: userId } });
  const changes = [];
  for (const device of devices) {
    const wanted = decideDeviceStatus(priceEurMwh, device.thresholdEurMwh, device.status, device.manualOverride, device.isCritical);
    if (wanted !== device.status) {
      const command = wanted === 'ON' ? 'TURN_ON' : 'TURN_OFF';
      await sendDeviceCommand({ device, command, userId, reason: 'price-threshold', metadata: { priceEurMwh, thresholdEurMwh: device.thresholdEurMwh } });
      changes.push({ id: device.id, name: device.name, status: wanted });
    }
  }
  return changes;
}
