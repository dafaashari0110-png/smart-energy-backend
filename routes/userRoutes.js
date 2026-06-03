const express = require('express');
const router = express.Router();
const { 
  getUser, 
  registerUser, 
  loginUser, 
  getHistory     
} = require('../controllers/userController');

router.get('/', getUser);
router.post('/register', registerUser);
router.post('/login', loginUser);

// 🚀 Rute BARU untuk Fitur Histori
router.get('/history/:userId', getHistory); // Ambil riwayat milik user tertentu

module.exports = router;