const mongoose = require('mongoose');

const CreditsSchema = new mongoose.Schema({}, {
  collection: 'credits',
  strict: false
});

module.exports = mongoose.model('Credits', CreditsSchema);
