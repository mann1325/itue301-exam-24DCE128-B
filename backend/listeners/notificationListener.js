import parcelEvents from '../events/parcelEvents.js';

export function registerNotificationListener() {
  parcelEvents.on('parcel-booked', async () => {
    console.log(`[NOTIFY] start ${new Date().toISOString()}`);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log(`[NOTIFY] done ${new Date().toISOString()}`);
    } catch (err) {
      console.error('[NOTIFY] error:', err.message);
    }
  });
}
