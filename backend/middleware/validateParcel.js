export default function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body;

  if (!destinationCity || typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    return res.status(400).json({ success: false, message: 'destinationCity is required' });
  }

  const weight = Number(weightKg);
  if (isNaN(weight) || weight < 0.1 || weight > 30) {
    return res.status(400).json({ success: false, message: 'weightKg must be between 0.1 and 30' });
  }

  if (!['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({ success: false, message: "serviceType must be 'standard' or 'express'" });
  }

  next();
}
