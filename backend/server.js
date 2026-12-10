const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not defined in environment variables.');
    }
    await connectDB();
    app.listen(PORT, () => {
      console.log(`MarketPulse backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start MarketPulse server:', error.message);
    process.exit(1);
  }
};

startServer();
