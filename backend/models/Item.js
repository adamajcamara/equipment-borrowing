const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    serialNumber: { type: String, required: true, unique: true, trim: true },
    condition: { type: String, enum: ['good', 'damaged', 'under repair'], default: 'good' },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);