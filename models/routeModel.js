const pool = require('../config/db');

const listRoutes = async () => {
  const result = await pool.query(`SELECT id, code, name, color FROM routes ORDER BY id`);
  return result.rows;
};

const getRouteById = async (id) => {
  const r = await pool.query(`SELECT id, code, name, color FROM routes WHERE id = $1`, [id]);
  if (!r.rows[0]) return null;
  const stops = await pool.query(
    `SELECT s.id, s.name, s.lat, s.lng, rs.stop_order
     FROM route_stops rs
     JOIN stops s ON s.id = rs.stop_id
     WHERE rs.route_id = $1
     ORDER BY rs.stop_order`,
    [id]
  );
  return { ...r.rows[0], stops: stops.rows };
};

module.exports = { listRoutes, getRouteById };
