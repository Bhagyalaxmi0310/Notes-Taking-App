// index.js
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectToMongoDB from './db/db.js';

import authRouter from './routes/auth.js';
import noteRoutes from './routes/noteRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use('/api/auth', authRouter);
app.use('/api/note', noteRoutes);


const startServer = async () => {
  try {
    await connectToMongoDB();
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(' Failed to start server:', error.message);
  }
};

startServer();
