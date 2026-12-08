export function notFound(req, res, next) {
  res.status(404).json({ success: false, message: 'Route not found' });
}

// eslint-disable-next-line no-unused-vars
export function globalError(err, req, res, next) {
  console.error(err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(err.errors).map((validationError) => validationError.message),
    });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid identifier' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'A record with that value already exists' });
  }

  return res.status(500).json({ success: false, message: 'Internal server error' });
}
