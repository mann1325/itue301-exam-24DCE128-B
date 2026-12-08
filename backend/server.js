import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { connectDB } from './config/db.js';
import requestLogger from './middleware/requestLogger.js';
import { notFound, globalError } from './middleware/errorHandlers.js';
import { registerNotificationListener } from './listeners/notificationListener.js';

import authRoutes from './routes/authRoutes.js';
import hubRoutes from './routes/hubRoutes.js';
import parcelRoutes from './routes/parcelRoutes.js';

const app = express();

app.use(requestLogger);
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

app.use(notFound);
app.use(globalError);

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();
  registerNotificationListener();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
