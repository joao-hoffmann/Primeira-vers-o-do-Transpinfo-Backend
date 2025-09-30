const busModel = require('../models/busModel');

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const listNearby = async ({ lat, lng, radius_km = 3 }) => {
  const buses = await busModel.listBuses();
  const nearby = buses
    .map((b) => ({
      ...b,
      distance_km: haversineKm(lat, lng, b.lat, b.lng)
    }))
    .filter((b) => b.distance_km <= radius_km)
    .sort((a, b) => a.distance_km - b.distance_km);
  return nearby;
};

const estimateEta = async ({ busId, stopLat, stopLng }) => {
  const bus = await busModel.getBusById(busId);
  if (!bus) throw new Error('Ônibus não encontrado');

  const distanceKm = haversineKm(bus.lat, bus.lng, stopLat, stopLng);
  const avgSpeedKmh = 20;
  const hours = distanceKm / avgSpeedKmh;
  const minutes = Math.round(hours * 60);
  return { busId: bus.id, distanceKm, minutes };
};

module.exports = { listNearby, estimateEta };
