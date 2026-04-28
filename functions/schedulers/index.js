const { onSchedule } = require('firebase-functions/v2/scheduler');

exports.dailyCleanup = onSchedule('every 24 hours', () => {
  console.log('[SCHED] Cleanup executed');
});