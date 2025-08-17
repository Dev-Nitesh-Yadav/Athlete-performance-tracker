# Athlete Performance Tracker 🏆

Node.js + Express + MongoDB app to log players, matches, and KPIs with a lightweight dashboard.

## Quick Start

1. **Install & Run Backend**
```bash
npm install
cp .env.example .env
# put your MongoDB connection string in .env
npm run dev    # runs nodemon server
```

2. **Seed Sample Data (optional)**
```bash
node seed/seed.js
```

3. **Open Demo Dashboard**
Open `client/index.html` in your browser (it fetches stats from `http://localhost:8000`).

## API Overview

- `GET /api/players` — list players
- `POST /api/players` — create player
- `GET /api/players/:id` — get player
- `PUT /api/players/:id` — update player
- `DELETE /api/players/:id` — delete player
- `GET /api/players/:id/stats` — aggregate KPI stats for a player

- `GET /api/matches` — list matches
- `POST /api/matches` — create match
- `GET /api/matches/:id` — get match
- `PUT /api/matches/:id` — update match
- `DELETE /api/matches/:id` — delete match

## Tech
- Express, Mongoose, CORS, Morgan, Dotenv
- Static client with Chart.js

## Notes
This is a learning starter. Add auth (JWT), validation libs, and production configs as needed.
