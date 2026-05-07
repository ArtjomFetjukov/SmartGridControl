# Nutika Elektrivõrgu Juhtimiskeskus

Fullstack project for smart electricity consumption control based on Nord Pool / Elering-style price data.

## Stack

- React + Vite frontend
- Node.js + Express backend
- MySQL 8.4 database
- Sequelize ORM
- JWT authentication
- Docker Compose
- Prometheus metrics endpoint
- Grafana + Loki containers

## Run locally

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:5173
- Backend health: http://localhost:5000/api/health
- Grafana: http://localhost:3001
- Prometheus: http://localhost:9090

## First account

The first registered user automatically becomes `MASTER`.

## Main API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/devices`
- `POST /api/devices`
- `POST /api/devices/:id/command`
- `GET /api/prices/current`
- `GET /api/prices/forecast`
- `GET /api/reports/savings`
- `GET /metrics`

## Coolify

Use Docker Compose deployment. Put secrets into Coolify environment variables, not into repository files:

- `JWT_SECRET`
- `DB_PASSWORD`
- `MYSQL_ROOT_PASSWORD`
- `DISCORD_WEBHOOK_URL` or Telegram variables

## Notes

The current price and forecast services are mocked so the project works immediately without API drama. Replace `backend/src/services/price.service.js` with real Elering/Nord Pool API logic when needed.
