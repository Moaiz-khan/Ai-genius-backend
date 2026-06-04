const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.protect = async (req, res, next) => {
  try {
    let token;
    
    // Check headers for authorization
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      const error = new Error('You are not logged in! Please log in to get access.');
      error.statusCode = 401;
      return next(error);
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists
    const currentUser = User.findUserById(decoded.id);
    if (!currentUser) {
      const error = new Error('The user belonging to this token does no longer exist.');
      error.statusCode = 401;
      return next(error);
    }

    // Grant access to protected route
    req.user = currentUser;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      err.statusCode = 401;
      err.message = 'Invalid or expired token! Please log in again.';
    }
    next(err);
  }
};

exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    // req.user is set in the protect middleware
    if (!roles.includes(req.user.role)) {
      const error = new Error('You do not have permission to perform this action');
      error.statusCode = 403; // Forbidden
      return next(error);
    }
    next();
  };
};
