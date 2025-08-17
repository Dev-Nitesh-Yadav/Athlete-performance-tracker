import mongoose from 'mongoose';

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, min: 0 },
  sport: { type: String, required: true, trim: true },
  team: { type: String, trim: true },
  position: { type: String, trim: true },
}, { timestamps: true });

export default mongoose.model('Player', playerSchema);
