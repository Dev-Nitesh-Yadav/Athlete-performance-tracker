import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  opponent: { type: String, trim: true },
  sport: { type: String, required: true, trim: true },
  kpis: {
    goals: { type: Number, default: 0 },
    assists: { type: Number, default: 0 },
    passes: { type: Number, default: 0 },
    tackles: { type: Number, default: 0 },
    speed: { type: Number, default: 0 },     // top speed (km/h)
    accuracy: { type: Number, default: 0 },  // percent 0-100
    stamina: { type: Number, default: 0 }    // percent 0-100
  },
  player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true }
}, { timestamps: true });

export default mongoose.model('Match', matchSchema);
