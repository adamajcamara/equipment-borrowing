const errorHandler = (error, req, res, next) => {
  let status = error.status || 500;
  if (error.name === 'ValidationError' || error.name === 'CastError') status = 400;
  if (error.code === 11000) return res.status(400).json({ message: 'That value already exists' });
  res.status(status).json({ message: error.message });
};

module.exports = errorHandler;