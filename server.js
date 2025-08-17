import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './src/config/db.js';
import playerRoutes from './src/routes/playerRoutes.js';
import matchRoutes from './src/routes/matchRoutes.js';
import errorHandler from './src/middleware/errorHandler.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// DB
connectDB();

// Middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

// Routes
app.get('/', (req, res) => res.json({ status: 'OK', message: 'Athlete Performance Tracker API' }));
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);

// Serve static client for convenience
app.use('/client', express.static(path.join(__dirname, 'client')));

// Error handler
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
