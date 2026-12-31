import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import data from './todoMockData.js';

dotenv.config();

mongoose.connect(`${process.env.DATABASE_URL}`);

await Task.deleteMany({});
await Task.insertMany(data);

mongoose.connection.close();
