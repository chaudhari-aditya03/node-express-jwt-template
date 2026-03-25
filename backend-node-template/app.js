const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger.json');
const logger = require('./utils/logger');
const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');
const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
