module.exports = function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON format.' });
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message });
  if (error.code === 11000) return res.status(409).json({ message: 'A record with this value already exists.' });
  return res.status(500).json({ message: 'Something went wrong. Please try again.' });
};
