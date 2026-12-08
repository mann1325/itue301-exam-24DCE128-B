import 'dotenv/config';
import mongoose from 'mongoose';
import Hub from '../models/Hub.js';

const hubs = [
  { name: 'Ahmedabad Central', city: 'Ahmedabad', pincode: '380001', isOperational: true },
  { name: 'Mumbai West', city: 'Mumbai', pincode: '400001', isOperational: true },
  { name: 'Delhi North', city: 'Delhi', pincode: '110001', isOperational: true },
  { name: 'Surat Inactive', city: 'Surat', pincode: '395001', isOperational: false },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const existing = await Hub.countDocuments();
  if (existing > 0) {
    console.log(`Skipping seed — ${existing} hubs already exist`);
  } else {
    await Hub.insertMany(hubs);
    console.log('Inserted 4 hubs');
  }

  await mongoose.disconnect();
  console.log('Disconnected');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
