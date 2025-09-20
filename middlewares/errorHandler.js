// Middleware global para manejo de errores
function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: true,
    message: err.message || 'Error interno del servidor',
    details: err.details || null
  });
}

module.exports = errorHandler;
