// config/db.js
const mysql = require('mysql2');
const config = require('./env');

// Membuat pool koneksi menggunakan DATABASE_URL dari env.js
const pool = mysql.createPool({
  uri: config.DATABASE_URL,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Mengubah pool menjadi promise agar bisa menggunakan async/await
const db = pool.promise();

// Cek koneksi saat server pertama kali dinyalakan
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
  } else {
    console.log('✅ Database connected successfully via MySQL pool...');
    connection.release();
  }
});

module.exports = db;