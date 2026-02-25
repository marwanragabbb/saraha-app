const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');
const sarahaAuthRoutes = require('./routes/sarahaAuthRoutes');
const sarahaMessageRoutes = require('./routes/sarahaMessageRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Saraha APP' });
});

app.use('/api/saraha/auth', sarahaAuthRoutes);
app.use('/api/saraha/messages', sarahaMessageRoutes);

// Error handling middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Saraha server running on port ${PORT}`);
});