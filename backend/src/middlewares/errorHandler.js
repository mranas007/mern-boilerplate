export const errorHandler = (err, req, res, next) => {
  // default to 500
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  // avoid leaking stack in production
  const payload = { message };
  if (process.env.NODE_ENV !== 'production') payload.stack = err.stack;

  res.status(status).json(payload);
};
