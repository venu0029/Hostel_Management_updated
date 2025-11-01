import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { insertStudents } from './utils/generateStudents.js';
import connectDB from './config/mongoDBConfig.js';

dotenv.config();

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await connectDB();
    
    console.log('Starting data seeding...');
    await insertStudents();
    
    console.log('Data seeding completed');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
