module.exports = (schema) => (req, _res, next) => {
  try {
    if (req.method === 'GET') return next();
    const parsed = schema.parse(req.body);
    req.body = parsed; next();
  } catch (e) {
    const err = new Error('Validation error');
    err.status = 422;
    err.details = e.errors || null;
    next(err);
  }
};
