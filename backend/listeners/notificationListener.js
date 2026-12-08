const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start | ${new Date().toISOString()} | Tracking: ${trackingId} | To: ${destinationCity} | Email: ${email || 'N/A'}`
    );

    setTimeout(() => {
      try {
        console.log(
          `[NOTIFY] done  | ${new Date().toISOString()} | SMS sent for ${trackingId}`
        );
      } catch (err) {
        console.error('[NOTIFY] error in timer:', err.message);
      }
    }, 2000);
  } catch (err) {
    console.error('[NOTIFY] error:', err.message);
  }
});
