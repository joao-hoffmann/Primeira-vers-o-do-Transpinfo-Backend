const routeService = require('../services/routeService');

const list = async (req, res, next) => {
  try {
    const routes = await routeService.listRoutes();
    res.json(routes);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const route = await routeService.getRouteById(id);
    if (!route) return res.status(404).json({ error: 'Rota não encontrada' });
    res.json(route);
  } catch (err) {
    next(err);
  }
};

module.exports = { list, getById };
