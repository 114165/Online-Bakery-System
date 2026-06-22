const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');

const userRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.send('Sweet Crumbs Bakery API is running');
});

// Start Server immediately (don't wait for MongoDB)
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Database Connection with Fallback
global.dbConnected = false;

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sweet_crumbs_bakery?directConnection=true', {
  serverSelectionTimeoutMS: 5000 // 5 seconds timeout
})
  .then(() => {
    console.log('✅ Connected to MongoDB Database');
    global.dbConnected = true;
  })
  .catch((error) => {
    console.error('⚠️ Could not connect to MongoDB. Using local fallback data instead.', error.message);
    global.dbConnected = false;
  });
