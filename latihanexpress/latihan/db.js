const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // ganti sesuai user MySQL kamu
  password: '',        // isi password kalau ada
  database: 'login_db' // ganti sesuai nama database kamu
});

db.connect((err) => {
  if (err) {
    console.error('❌ Gagal koneksi ke database:', err);
  } else {
    console.log('✅ Terhubung ke MySQL');
  }
});

module.exports = db;
const express = require('express');
const app = express();
const db = require('./db'); // panggil koneksi
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Contoh route insert data
app.post('/tambah-user', (req, res) => {
  const { nama, email } = req.body;

  const query = 'INSERT INTO users (name, alamat_email) VALUES (?, ?)';
  db.query(query, [nama, email], (err, result) => {
    if (err) {
      console.error(err);
      res.send('Gagal insert data');
    } else {
      res.send('Data berhasil ditambahkan');
    }
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
