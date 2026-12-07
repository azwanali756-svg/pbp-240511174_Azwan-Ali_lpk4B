require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Item = require('./models/Item');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Koneksi ke MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Berhasil terhubung ke MongoDB Atlas'))
  .catch((err) => console.error('Gagal terhubung ke MongoDB:', err.message));

// 1. GET semua item
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json({ sukses: true, data: items });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

// 2. GET item berdasarkan ID
app.get('/api/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ sukses: false, pesan: 'Item tidak ditemukan' });
    res.status(200).json({ sukses: true, data: item });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: 'Format ID tidak valid' });
  }
});

// 3. POST tambah item baru
app.post('/api/items', async (req, res) => {
  try {
    const { nama, harga } = req.body;
    const itemBaru = await Item.create({ nama, harga });
    res.status(201).json({ sukses: true, data: itemBaru });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// 4. PUT update item berdasarkan ID
app.put('/api/items/:id', async (req, res) => {
  try {
    const itemUpdate = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!itemUpdate) return res.status(404).json({ sukses: false, pesan: 'Item tidak ditemukan' });
    res.status(200).json({ sukses: true, data: itemUpdate });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

// 5. DELETE hapus item berdasarkan ID
app.delete('/api/items/:id', async (req, res) => {
  try {
    const itemHapus = await Item.findByIdAndDelete(req.params.id);
    if (!itemHapus) return res.status(404).json({ sukses: false, pesan: 'Item tidak ditemukan' });
    res.status(200).json({ sukses: true, pesan: 'Item berhasil dihapus', data: itemHapus });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: 'Format ID tidak valid' });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});