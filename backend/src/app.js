const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const itemsRoutes = require('./routes/items.routes');
const error = require('./middlewares/error.middleware');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/items', itemsRoutes);

// Error handler last
app.use(error());

module.exports = app;
