const routeModel = require('../models/routeModel');

const listRoutes = async () => routeModel.listRoutes();
const getRouteById = async (id) => routeModel.getRouteById(id);

module.exports = { listRoutes, getRouteById };
