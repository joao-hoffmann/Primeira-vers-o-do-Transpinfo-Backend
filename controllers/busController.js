const busService = require('../services/busService');
const pool = require('../config/db');

const nearby = async (req, res, next) => {
  try {
    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    const radius_km = parseFloat(req.query.radius_km) || 3;
    if (Number.isNaN(lat) || Number.isNaN(lng)) return res.status(400).json({ error: 'Lat/Lng inválidos' });

    const buses = await busService.listNearby({ lat, lng, radius_km });
    return res.json(buses);
  } catch (err) {
    next(err);
  }
};

const eta = async (req, res, next) => {
  try {
    const busId = parseInt(req.params.busId);
    const stopId = parseInt(req.query.stopId);
    if (!stopId) return res.status(400).json({ error: 'Parâmetro stopId necessário' });

    const r = await pool.query(`SELECT id, name, lat, lng FROM stops WHERE id = $1`, [stopId]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Parada não encontrada' });
    const stop = r.rows[0];

    const result = await busService.estimateEta({ busId, stopLat: stop.lat, stopLng: stop.lng });
    return res.json({ eta: result.minutes, distance_km: Number(result.distanceKm.toFixed(3)) });
  } catch (err) {
    next(err);
  }
};

module.exports = { nearby, eta };
