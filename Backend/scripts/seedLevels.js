import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Level from '../src/models/Level.js';

dotenv.config();

const levels = [
  { name: 'Superlevel', description: 'The highest level', order: 1 },
  { name: 'Beginner', description: 'Entry level', order: 2 },
  { name: 'Intermediate', description: 'Mid level', order: 3 },
  { name: 'Advanced', description: 'High level', order: 4 }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Level.deleteMany({});
  await Level.insertMany(levels);
  console.log('Levels seeded');
  mongoose.disconnect();
}

seed();
