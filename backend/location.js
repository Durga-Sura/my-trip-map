const validateLocationAccess = (req, res, next) => {
  const { locationAccess } = req.body;
  
  if (!locationAccess) {
    return res.status(400).json({
      success: false,
      message: 'Location access consent is required'
    });
  }
  
  // In a real application, you would store this consent in the database
  // along with the timestamp and user confirmation
  req.locationConsent = {
    granted: locationAccess === 'true' || locationAccess === true,
    timestamp: new Date()
  };
  
  next();
};

module.exports = { validateLocationAccess };
