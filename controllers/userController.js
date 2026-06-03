const db = require('../config/db'); // Pastikan koneksi database di-import

// Fungsi getUser yang sudah ada milik tim Anda (biarkan saja)
const getUser = (req, res) => {
  // ... kode getUser bawaan tim Anda ...
};

// FUNGSI: Untuk menyimpan data registrasi dari Frontend ke MySQL
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validasi input
    if (!name || !email || !password) {
      return res.status(400).json({ status: 'error', message: 'Semua data wajib diisi!' });
    }

    // 2. Jalankan query INSERT ke database MySQL XAMPP
    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    await db.query(query, [name, email, password]);

    // 3. Kirim respon sukses ke React
    return res.status(201).json({
      status: 'success',
      message: 'Akun berhasil disimpan ke database MySQL!'
    });

  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ status: 'error', message: 'Email sudah terdaftar!' });
    }
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// FUNGSI: Verifikasi Email & Password di MySQL
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validasi input kosong
    if (!email || !password) {
      return res.status(400).json({ status: 'error', message: 'Email dan password wajib diisi!' });
    }

    // 2. Cari user berdasarkan email di database
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.query(query, [email]);

    // Jika user tidak ditemukan
    if (rows.length === 0) {
      return res.status(401).json({ status: 'error', message: 'Email atau password salah!' });
    }

    const user = rows[0];

    // 3. Cocokkan password (teks polos sesuai database saat ini)
    if (user.password !== password) {
      return res.status(401).json({ status: 'error', message: 'Email atau password salah!' });
    }

    // 4. Jika cocok, kirim respon sukses beserta data user ke React
    return res.status(200).json({
      status: 'success',
      message: 'Login berhasil!',
      data: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// ✅ FUNGSI REVISI: Mengambil data histori yang namanya SAMA PERSIS dengan template React Anda
const getHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    // Menggunakan alias `usage_kwh AS usage` agar dibaca oleh {item.usage} di Frontend Anda
    const query = 'SELECT month, usage_kwh AS `usage`, bill, status FROM energy_history WHERE user_id = ? ORDER BY created_at DESC';
    const [rows] = await db.query(query, [userId]);

    return res.status(200).json({
      status: 'success',
      data: rows
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// FUNGSI: Menyimpan catatan histori konsumsi/prediksi baru
const addHistory = async (req, res) => {
  try {
    const { userId, month, usageKwh, bill, status } = req.body;

    // Validasi data input dari frontend
    if (!userId || !month || !usageKwh || !bill || !status) {
      return res.status(400).json({ status: 'error', message: 'Data histori tidak lengkap!' });
    }

    const query = 'INSERT INTO energy_history (user_id, month, usage_kwh, bill, status) VALUES (?, ?, ?, ?, ?)';
    await db.query(query, [userId, month, usageKwh, bill, status]);

    return res.status(201).json({
      status: 'success',
      message: 'Histori konsumsi berhasil dicatat!'
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// Pastikan semua fungsi ikut diekspor di paling bawah
module.exports = { getUser, registerUser, loginUser, getHistory, addHistory };