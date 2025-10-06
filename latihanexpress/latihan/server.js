const db = require('../db');
 // kalau kamu pisahkan koneksi
app.post('/daftar', function (req, res) {
    const { alamat_email, password, name, umur } = req.body;

    // Cek user di database
    const checkQuery = 'SELECT * FROM users WHERE alamat_email = ? OR name = ?';
    db.query(checkQuery, [alamat_email, name], (err, result) => {
        if (err) {
            console.error(err);
            return res.send("Terjadi kesalahan server.");
        }

        if (result.length > 0) {
            return res.send("Email atau username sudah digunakan!");
        } else {
            // Simpan ke database
            const insertQuery = 'INSERT INTO users (alamat_email, password, name, umur) VALUES (?, ?, ?, ?)';
            db.query(insertQuery, [alamat_email, password, name, umur], (err, result) => {
                if (err) {
                    console.error(err);
                    return res.send("Gagal menyimpan data.");
                }

                res.send(`
                    <h2>Data berhasil disimpan ke database!</h2>
                    <p>Email : ${alamat_email}</p>
                    <p>Password : ${password}</p>
                    <p>Username : ${name}</p>
                    <p>Umur : ${umur}</p>
                `);
            });
        }
    });
});
