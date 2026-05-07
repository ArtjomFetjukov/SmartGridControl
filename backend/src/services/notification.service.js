import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export async function sendNotification(message) {
  const jobs = [];
  if (env.discordWebhookUrl) {
    jobs.push(fetch(env.discordWebhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: message }) }));
  }
  if (env.telegramBotToken && env.telegramChatId) {
    const url = `https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`;
    jobs.push(fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: env.telegramChatId, text: message }) }));
  }
  try { await Promise.allSettled(jobs); } catch (error) { logger.error({ error: error.message }, 'notification failed'); }
}
