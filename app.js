const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const routesRoutes = require('./routes/routes');
const busesRoutes = require('./routes/buses');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/routes', routesRoutes);
app.use('/api/buses', busesRoutes);

app.get('/health', (req, res) => res.json({ ok: true, time: new Date() }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
