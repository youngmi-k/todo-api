import dotenv from 'dotenv';
import espress from 'express';
import connectDB from './db.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = espress();
app.use(espress.json());

await connectDB();

app.use('/tasks', taskRoutes);
app.use('/subscriptions', subscriptionRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server Started'));
