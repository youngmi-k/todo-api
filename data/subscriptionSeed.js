import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Subscription from '../models/Subscription.js';
import data from './subscripitionMockData.js';

dotenv.config();

mongoose.connect(process.env.DATABASE_URL);

await Subscription.deleteMany({});
await Subscription.insertMany(data);

mongoose.connection.close();
