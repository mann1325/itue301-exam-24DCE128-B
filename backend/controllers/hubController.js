import Hub from '../models/Hub.js';
import cache from '../utils/cache.js';

const CACHE_KEY = 'hubs:all';

export async function listHubs(req, res, next) {
  try {
    const cached = cache.get(CACHE_KEY);
    if (cached) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({ success: true, hubs: cached });
    }

    const hubs = await Hub.find();
    cache.set(CACHE_KEY, hubs, 60);
    res.set('X-Cache', 'MISS');
    return res.status(200).json({ success: true, hubs });
  } catch (err) {
    next(err);
  }
}

export async function updateHub(req, res, next) {
  try {
    const { id } = req.params;
    const { isOperational } = req.body || {};

    if (typeof isOperational !== 'boolean') {
      return res.status(400).json({ success: false, message: 'isOperational must be a boolean' });
    }

    const hub = await Hub.findByIdAndUpdate(
      id,
      { isOperational },
      { returnDocument: 'after', runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({ success: false, message: 'Hub not found' });
    }

    cache.del(CACHE_KEY);
    return res.status(200).json({ success: true, hub });
  } catch (err) {
    next(err);
  }
}
