const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Service URLs
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:4001';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:4002';
const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || 'http://localhost:4003';

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'api-gateway',
    timestamp: new Date().toISOString()
  });
});

// User service routes
app.all('/users/*', async (req, res) => {
  try {
    const path = req.path.replace('/users', '');
    const response = await axios({
      method: req.method,
      url: `${USER_SERVICE_URL}${path}`,
      data: req.body,
      headers: {
        ...req.headers,
        host: new URL(USER_SERVICE_URL).host
      }
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('User service error:', error.message);
    res.status(error.response?.status || 500).json({
      error: 'User service unavailable',
      message: error.message
    });
  }
});

// Product service routes
app.all('/products/*', async (req, res) => {
  try {
    const path = req.path.replace('/products', '');
    const response = await axios({
      method: req.method,
      url: `${PRODUCT_SERVICE_URL}${path}`,
      data: req.body,
      headers: {
        ...req.headers,
        host: new URL(PRODUCT_SERVICE_URL).host
      }
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('Product service error:', error.message);
    res.status(error.response?.status || 500).json({
      error: 'Product service unavailable',
      message: error.message
    });
  }
});

app.get('/products', async (req, res) => {
  try {
    const response = await axios.get(`${PRODUCT_SERVICE_URL}/`);
    res.json(response.data);
  } catch (error) {
    console.error('Product service error:', error.message);
    res.status(500).json({
      error: 'Product service unavailable',
      message: error.message
    });
  }
});

// Order service routes
app.all('/orders/*', async (req, res) => {
  try {
    const path = req.path.replace('/orders', '');
    const response = await axios({
      method: req.method,
      url: `${ORDER_SERVICE_URL}${path}`,
      data: req.body,
      headers: {
        ...req.headers,
        host: new URL(ORDER_SERVICE_URL).host
      }
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('Order service error:', error.message);
    res.status(error.response?.status || 500).json({
      error: 'Order service unavailable',
      message: error.message
    });
  }
});

app.post('/orders', async (req, res) => {
  try {
    const response = await axios.post(`${ORDER_SERVICE_URL}/`, req.body, {
      headers: req.headers
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('Order service error:', error.message);
    res.status(error.response?.status || 500).json({
      error: 'Order service unavailable',
      message: error.message
    });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({
    service: 'E-Commerce API Gateway',
    version: '1.0.0',
    endpoints: {
      users: '/users/*',
      products: '/products/*',
      orders: '/orders/*',
      health: '/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Gateway error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
  console.log(`📡 Routing to:`);
  console.log(`   - User Service: ${USER_SERVICE_URL}`);
  console.log(`   - Product Service: ${PRODUCT_SERVICE_URL}`);
  console.log(`   - Order Service: ${ORDER_SERVICE_URL}`);
});
