const mongoose = require('mongoose');

const consultantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  schedule: { type: String, required: true }
});

module.exports = mongoose.model('Consultant', consultantSchema);