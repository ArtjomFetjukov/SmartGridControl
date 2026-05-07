import client from 'prom-client';
client.collectDefaultMetrics();
export async function metrics(req, res) {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
}
