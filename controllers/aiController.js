exports.freeModel = (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'Access granted to Free Model endpoint.',
      userRole: req.user.role
    }
  });
};

exports.premiumModel = (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'Access granted to Premium Model endpoint.',
      userRole: req.user.role
    }
  });
};

exports.purgeCache = (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'System cache has been purged successfully.',
      userRole: req.user.role
    }
  });
};
