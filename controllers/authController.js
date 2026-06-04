const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/userModel');

const generateAccessToken = (id, email, role) => {
  return jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });
};

const generateRefreshToken = (id, email, role) => {
  return jwt.sign({ id, email, role }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      const error = new Error('Please provide email and password');
      error.statusCode = 400;
      return next(error);
    }

    // Check if user exists
    const user = User.findUserByEmail(email);
    if (!user) {
      const error = new Error('Incorrect email or password');
      error.statusCode = 401;
      return next(error);
    }

    // Check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error = new Error('Incorrect email or password');
      error.statusCode = 401;
      return next(error);
    }

    // Generate tokens
    const accessToken = generateAccessToken(user.id, user.email, user.role);
    const refreshToken = generateRefreshToken(user.id, user.email, user.role);

    // Set refresh token in cookie
    const cookieOptions = {
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    };

    res.cookie('jwt', refreshToken, cookieOptions);

    res.status(200).json({
      status: 'success',
      accessToken,
    });
  } catch (err) {
    next(err);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.jwt;

    if (!refreshToken) {
      const error = new Error('No refresh token provided, please log in again.');
      error.statusCode = 401;
      return next(error);
    }

    // Verify token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Check if user still exists
    const currentUser = User.findUserById(decoded.id);
    if (!currentUser) {
      const error = new Error('The user belonging to this token no longer exists.');
      error.statusCode = 401;
      return next(error);
    }

    // Issue new access token
    const accessToken = generateAccessToken(currentUser.id, currentUser.email, currentUser.role);

    res.status(200).json({
      status: 'success',
      accessToken,
    });
  } catch (err) {
    // Handling jwt expiration or invalid signature
    if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
      err.statusCode = 401;
      err.message = 'Invalid or expired refresh token. Please log in again.';
    }
    next(err);
  }
};
