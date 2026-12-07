const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: [true, 'Nama item wajib diisi'],
    trim: true
  },
  harga: {
    type: Number,
    required: [true, 'Harga item wajib diisi'],
    min: [0, 'Harga tidak boleh negatif']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Item', itemSchema);