const { onCall } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
admin.initializeApp();

exports.twinDeploy = onCall((req) => {
  console.log('Twin deployment trigger');
  return { status: 'success', target: req.data?.target || 'infinityfree' };
});