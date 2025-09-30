const pool = require('../config/db');

const listBuses = async () => {
  const result = await pool.query(`SELECT id, plate, route_id, lat, lng, heading, updated_at FROM buses`);
  return result.rows;
};

const getBusById = async (id) => {
  const r = await pool.query(`SELECT id, plate, route_id, lat, lng, heading, updated_at FROM buses WHERE id = $1`, [id]);
  return r.rows[0];
};

module.exports = { listBuses, getBusById };
