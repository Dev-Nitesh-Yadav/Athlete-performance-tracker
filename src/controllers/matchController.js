import Match from '../models/Match.js';

export const getMatches = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.player) filter.player = req.query.player;
    if (req.query.sport) filter.sport = req.query.sport;
    const matches = await Match.find(filter).populate('player', 'name sport team').sort({ date: -1 });
    res.json(matches);
  } catch (err) { next(err); }
};

export const createMatch = async (req, res, next) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (err) { next(err); }
};

export const getMatch = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.id).populate('player', 'name sport team');
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json(match);
  } catch (err) { next(err); }
};

export const updateMatch = async (req, res, next) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json(match);
  } catch (err) { next(err); }
};

export const deleteMatch = async (req, res, next) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) return res.status(404).json({ message: 'Match not found' });
    res.json({ message: 'Match deleted' });
  } catch (err) { next(err); }
};
