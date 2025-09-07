module.exports = function () {
  // eslint-disable-next-line no-unused-vars
  return (err, _req, res, _next) => {
    const status = err.status || 500;
    res.status(status).json({ error: { message: err.message || 'Server error', details: err.details || null } });
  };
};
