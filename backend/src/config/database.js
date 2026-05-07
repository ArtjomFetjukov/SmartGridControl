import { Sequelize, DataTypes } from 'sequelize';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: 'mysql',
  logging: msg => logger.debug(msg),
  define: { underscored: true }
});

export const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  passwordHash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('MASTER', 'USER'), defaultValue: 'USER' },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
});

export const Device = sequelize.define('Device', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  connectionType: { type: DataTypes.ENUM('HTTP', 'MQTT', 'MOCK'), defaultValue: 'MOCK' },
  endpoint: { type: DataTypes.STRING, allowNull: false },
  thresholdEurMwh: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 120 },
  isCritical: { type: DataTypes.BOOLEAN, defaultValue: false },
  status: { type: DataTypes.ENUM('ON', 'OFF', 'UNKNOWN'), defaultValue: 'UNKNOWN' },
  manualOverride: { type: DataTypes.BOOLEAN, defaultValue: false },
  lastSeenAt: { type: DataTypes.DATE }
});

export const PriceHistory = sequelize.define('PriceHistory', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  priceEurMwh: { type: DataTypes.FLOAT, allowNull: false },
  source: { type: DataTypes.STRING, defaultValue: 'mock-elering' },
  measuredAt: { type: DataTypes.DATE, allowNull: false }
});

export const DeviceLog = sequelize.define('DeviceLog', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  command: { type: DataTypes.STRING, allowNull: false },
  statusBefore: { type: DataTypes.STRING },
  statusAfter: { type: DataTypes.STRING },
  reason: { type: DataTypes.STRING },
  metadata: { type: DataTypes.JSON }
});

export const NotificationSetting = sequelize.define('NotificationSetting', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  channel: { type: DataTypes.ENUM('DISCORD', 'TELEGRAM'), defaultValue: 'DISCORD' },
  criticalThresholdEurMwh: { type: DataTypes.FLOAT, defaultValue: 200 },
  enabled: { type: DataTypes.BOOLEAN, defaultValue: false }
});

User.hasMany(Device, { foreignKey: { allowNull: false } });
Device.belongsTo(User);
User.hasMany(DeviceLog, { foreignKey: { allowNull: false } });
DeviceLog.belongsTo(User);
Device.hasMany(DeviceLog, { foreignKey: { allowNull: false } });
DeviceLog.belongsTo(Device);
User.hasOne(NotificationSetting, { foreignKey: { allowNull: false } });
NotificationSetting.belongsTo(User);

export async function initDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();
}
