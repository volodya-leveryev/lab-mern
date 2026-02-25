const mongoose = require('mongoose');

const OverviewSchema = new mongoose.Schema({}, {
  collection: 'overview',
  strict: false
});

module.exports = mongoose.model('Overview', OverviewSchema);
