import Parcel from '../models/Parcel.js';
import Hub from '../models/Hub.js';
import Customer from '../models/Customer.js';
import parcelEvents from '../events/parcelEvents.js';

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

export async function createParcel(req, res, next) {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    const hub = await Hub.findById(originHubId);
    if (!hub) {
      return res.status(400).json({ success: false, message: 'Origin hub not found' });
    }
    if (!hub.isOperational) {
      return res.status(400).json({ success: false, message: 'Origin hub is not operational' });
    }

    const weight = Number(weightKg);
    const multiplier = serviceType === 'express' ? 1.5 : 1;
    const charge = Math.round((50 + 20 * weight) * multiplier);

    const trackingId = 'SP' + Date.now() + Math.floor(Math.random() * 10000);

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg: weight,
      serviceType,
      charge,
    });

    const customer = await Customer.findById(req.user.id).select('email');
    parcelEvents.emit('parcel-booked', {
      trackingId,
      destinationCity,
      email: customer?.email,
    });

    return res.status(201).json({ success: true, parcel });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'Duplicate trackingId, please retry' });
    }
    next(err);
  }
}

export async function myParcels(req, res, next) {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({ success: true, parcels });
  } catch (err) {
    next(err);
  }
}

export async function listParcels(req, res, next) {
  try {
    const parcels = await Parcel.find()
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({ success: true, parcels });
  } catch (err) {
    next(err);
  }
}

export async function cancelParcel(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' });
    }

    if (parcel.customerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ success: false, message: 'Not your parcel' });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
    }

    parcel.status = 'cancelled';
    await parcel.save();

    return res.status(200).json({ success: true, parcel });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' });
    }

    const currentIndex = FLOW.indexOf(parcel.status);
    const { status } = req.body || {};
    const newIndex = FLOW.indexOf(status);

    if (currentIndex === -1 || newIndex === -1 || newIndex !== currentIndex + 1) {
      return res.status(400).json({ success: false, message: 'Invalid status transition' });
    }

    parcel.status = status;
    await parcel.save();

    return res.status(200).json({ success: true, parcel });
  } catch (err) {
    next(err);
  }
}
