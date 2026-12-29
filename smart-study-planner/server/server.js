import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import sessionRoutes from './routes/sessions.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({
  origin(origin, callback) {
    // Allow requests without an Origin header (Postman/curl) and the local Vite app.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Smart Study Planner API is running.' });
});

app.use('/api/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);

app.use((err, _req, res, _next) => {
  console.error('Request error:', err.message);
  const status = err.message.startsWith('CORS blocked') ? 403 : 500;
  res.status(status).json({ message: err.message || 'Unexpected server error.' });
});

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is missing. Create server/.env using server/.env.example and add your MongoDB connection string.');
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is missing. Add a private JWT_SECRET value to server/.env.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB.');
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

startServer();
