import { Device } from '../config/database.js';
import { sendDeviceCommand } from '../services/device.service.js';

export async function listDevices(req, res, next) {
  try { res.json(await Device.findAll({ where: { UserId: req.user.id }, order: [['createdAt', 'DESC']] })); } catch (e) { next(e); }
}
export async function createDevice(req, res, next) {
  try { res.status(201).json(await Device.create({ ...req.body, UserId: req.user.id, status: 'UNKNOWN', lastSeenAt: new Date() })); } catch (e) { next(e); }
}
export async function updateDevice(req, res, next) {
  try {
    const device = await Device.findOne({ where: { id: req.params.id, UserId: req.user.id } });
    if (!device) return res.status(404).json({ message: 'Device not found' });
    await device.update(req.body);
    res.json(device);
  } catch (e) { next(e); }
}
export async function deleteDevice(req, res, next) {
  try {
    const count = await Device.destroy({ where: { id: req.params.id, UserId: req.user.id } });
    if (!count) return res.status(404).json({ message: 'Device not found' });
    res.status(204).send();
  } catch (e) { next(e); }
}
export async function commandDevice(req, res, next) {
  try {
    const device = await Device.findOne({ where: { id: req.params.id, UserId: req.user.id } });
    if (!device) return res.status(404).json({ message: 'Device not found' });
    const updated = await sendDeviceCommand({ device, command: req.body.command, userId: req.user.id, reason: 'manual' });
    res.json(updated);
  } catch (e) { next(e); }
}
export async function vacationMode(req, res, next) {
  try {
    const devices = await Device.findAll({ where: { UserId: req.user.id, isCritical: false } });
    const results = [];
    for (const device of devices) results.push(await sendDeviceCommand({ device, command: 'TURN_OFF', userId: req.user.id, reason: 'vacation-mode' }));
    res.json(results);
  } catch (e) { next(e); }
}
