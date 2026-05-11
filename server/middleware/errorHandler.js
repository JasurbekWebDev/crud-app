const errorHandler = (err, req, res, next) => {
  console.error('❌ Xato:', err.message);

  // Mongoose validatsiya xatosi
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({ success: false, errors });
  }

  // Mongoose duplicate key (unique constraint)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      message: `Bu ${field} allaqachon ro'yhatdan o'tgan`,
    });
  }

  // Mongoose noto'g'ri ID formati
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Noto\'g\'ri ID formati',
    });
  }

  // Boshqa xatolar
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server ichki xatosi',
  });
};

module.exports = errorHandler;
