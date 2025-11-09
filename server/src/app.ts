import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { todoRoutes } from './routes/todoRoutes';
import { errorHandler, notFound } from './middleware/errorHandler';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/todos', todoRoutes);

// Handle undefined routes
app.use(notFound);

// Error handling middleware
app.use(errorHandler);

export default app;