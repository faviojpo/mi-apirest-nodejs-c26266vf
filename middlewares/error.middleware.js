export function errorMiddleware(error, _req, res, _next) {
  if (res.headersSent) {
    return;
  }

  console.error(error);

  const statusCode = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status)
      ? error.status
      : 500;

  const message = statusCode >= 500
    ? 'Error interno o fallo al comunicarse con el servicio de datos.'
    : error.message;

  res.status(statusCode).json({ error: message });
}