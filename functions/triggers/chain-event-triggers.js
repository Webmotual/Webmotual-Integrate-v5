const { onDocumentUpdated } = require('firebase-functions/v2/firestore');

exports.onChainSync = onDocumentUpdated('chain_events/{eventId}', async (event) => {
  console.log(`[CHAIN] Sync processed for ${event.params.eventId}`);
});