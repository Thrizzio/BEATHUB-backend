const express = require('express');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const multer = require('multer');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger Definition (kept simple)
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Kalvium Node API',
      version: '1.0.0',
    },
  },
  apis: ['./routes/*.js'],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/books', require('./routes/books.routes'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api', require('./routes/songs'));

// Minimal upload route for tests
const upload = multer({ dest: path.join(__dirname, 'uploads') });
app.post('/api/user/upload', upload.single('profilePic'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  return res.status(201).json({ uploaded: true });
});

// Test endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'UP' });
});

module.exports = app;
