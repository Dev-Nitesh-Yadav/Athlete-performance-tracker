import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Player from '../src/models/Player.js';
import Match from '../src/models/Match.js';
import connectDB from '../src/config/db.js';

dotenv.config();

const run = async () => {
  await connectDB();
  await Player.deleteMany({});
  await Match.deleteMany({});

  const players = await Player.insertMany([
    { name: 'Rohan Sharma', age: 22, sport: 'Football', team: 'Kanpur FC', position: 'Forward' },
    { name: 'Aman Gupta', age: 24, sport: 'Cricket', team: 'Lucknow XI', position: 'Batsman' },
  ]);

  const [rohan, aman] = players;

  await Match.insertMany([
    {
      date: new Date(),
      opponent: 'Lucknow United',
      sport: 'Football',
      player: rohan._id,
      kpis: { goals: 2, assists: 1, passes: 35, tackles: 5, speed: 31.2, accuracy: 78, stamina: 85 }
    },
    {
      date: new Date(),
      opponent: 'Noida FC',
      sport: 'Football',
      player: rohan._id,
      kpis: { goals: 1, assists: 0, passes: 22, tackles: 3, speed: 29.1, accuracy: 71, stamina: 80 }
    },
    {
      date: new Date(),
      opponent: 'Delhi Capitals',
      sport: 'Cricket',
      player: aman._id,
      kpis: { goals: 0, assists: 0, passes: 0, tackles: 0, speed: 26.3, accuracy: 64, stamina: 77 }
    }
  ]);

  console.log('Seeded sample data.');
  await mongoose.connection.close();
};

run().catch(e => { console.error(e); process.exit(1); });
