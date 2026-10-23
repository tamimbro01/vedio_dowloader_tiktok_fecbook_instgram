export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error('[Error Handler]:', err.stack || err.message || err);

  const statusCode = err.statusCode || 500;
  const message = err.clientMessage || err.message || 'An unexpected error occurred while processing your request.';

  res.status(statusCode).json({
    success: false,
    error: message,
    code: err.code || 'INTERNAL_SERVER_ERROR',
  });
}
