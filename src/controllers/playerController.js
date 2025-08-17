import Player from '../models/Player.js';
import Match from '../models/Match.js';
import mongoose from 'mongoose';

export const getPlayers = async (req, res, next) => {
  try {
    const players = await Player.find().sort({ createdAt: -1 });
    res.json(players);
  } catch (err) { next(err); }
};

export const createPlayer = async (req, res, next) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json(player);
  } catch (err) { next(err); }
};

export const getPlayer = async (req, res, next) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (err) { next(err); }
};

export const updatePlayer = async (req, res, next) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (err) { next(err); }
};

export const deletePlayer = async (req, res, next) => {
  try {
    const player = await Player.findByIdAndDelete(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json({ message: 'Player deleted' });
  } catch (err) { next(err); }
};

export const playerStats = async (req, res, next) => {
  try {
    const playerId = new mongoose.Types.ObjectId(req.params.id);
    const agg = await Match.aggregate([
      { $match: { player: playerId } },
      { $group: {
          _id: '$player',
          games: { $count: {} },
          goals: { $sum: '$kpis.goals' },
          assists: { $sum: '$kpis.assists' },
          passes: { $sum: '$kpis.passes' },
          tackles: { $sum: '$kpis.tackles' },
          avgSpeed: { $avg: '$kpis.speed' },
          avgAccuracy: { $avg: '$kpis.accuracy' },
          avgStamina: { $avg: '$kpis.stamina' },
        }
      },
      { $project: {
          _id: 0,
          games: 1, goals: 1, assists: 1, passes: 1, tackles: 1,
          avgSpeed: { $round: ['$avgSpeed', 2] },
          avgAccuracy: { $round: ['$avgAccuracy', 2] },
          avgStamina: { $round: ['$avgStamina', 2] }
        }
      }
    ]);
    res.json(agg[0] || { games: 0, goals: 0, assists: 0, passes: 0, tackles: 0, avgSpeed: 0, avgAccuracy: 0, avgStamina: 0 });
  } catch (err) { next(err); }
};
