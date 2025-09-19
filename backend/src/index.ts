import cors from 'cors';
import express from 'express';
import { helmetConfig } from './configs/helmet-config';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { logger, requestLogger } from './middleware/logger';
import routes from './routes';

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmetConfig());

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use(logger);
app.use(requestLogger);

// Routes
app.use('/api', routes);

// Error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 API endpoints: http://localhost:${PORT}/api/todos`);
});

export default app;
