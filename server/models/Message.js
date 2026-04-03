const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 100, trim: true },
    email: { type: String, required: true, maxlength: 200, trim: true },
    subject: { type: String, required: true, maxlength: 200, trim: true },
    message: { type: String, required: true, maxlength: 2000, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
