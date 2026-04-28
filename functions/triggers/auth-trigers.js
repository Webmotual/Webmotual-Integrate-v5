const { onDocumentCreated } = require('firebase-functions/v2/firestore');

exports.onUserCreate = onDocumentCreated('users/{uid}', async (snap) => {
  console.log(`[AUTH] New user ${snap.params.uid} created`);
});