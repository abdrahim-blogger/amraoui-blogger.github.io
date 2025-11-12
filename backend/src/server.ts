import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';
import reservationsRouter from './routes/reservations.js';
import transactionsRouter from './routes/transactions.js';
import inventoryRouter from './routes/inventory.js';
import settingsRouter from './routes/settings.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/reservations', reservationsRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/settings', settingsRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Wedding Suit Reservation API',
    version: '1.0.0',
    endpoints: {
      reservations: '/api/reservations',
      transactions: '/api/transactions',
      inventory: '/api/inventory',
      settings: '/api/settings',
      health: '/api/health'
    }
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const startServer = async () => {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('⚠️  Warning: Database connection failed. Please check your MySQL configuration.');
      console.log('📝 Make sure to:');
      console.log('   1. Install MySQL server');
      console.log('   2. Create the database using: mysql -u root -p < database.sql');
      console.log('   3. Update .env file with correct database credentials');
    }
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📊 API Documentation: http://localhost:${PORT}/`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
