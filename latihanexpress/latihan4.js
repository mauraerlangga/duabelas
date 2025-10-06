import express from "express";
import mysql from 'mysql2/promise';

const app = express();
const port = 3400;

let connection;

async function startServer() {
  try {
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'login_maur'
    });
    console.log("✅ Terhubung ke database");

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.set('view engine', 'ejs')

    app.get('/register', (req, res) => {
      res.send(`
        <form action='/register' method='post'>
          <h1>HALAMAN REGISTER</h1>
          <div>
            Username <input type='text' name='username' />
          </div>
          <div>
            Password <input type='text' name='password' />
          </div>
          <button type='submit'>REGISTER</button>
        </form>
      `);
    });

    app.post('/register', async (req, res) => {
      const { username, password } = req.body;

      try {
        const [existing] = await connection.query(
          'SELECT * FROM biodata WHERE name = ?', [username]
        );

        if (existing.length > 0) {
          return res.send("Username sudah digunakan!");
        }

        await connection.query(
          'INSERT INTO biodata (name, password) VALUES (?, ?)',
          [username, password]
        );

        res.send(`
          <h2>Data berhasil disimpan ke database!</h2>
          <p>Username : ${username}</p>
          <p>Password : ${password}</p>
        `);
      } catch (err) {
        console.error(err);
        res.send("Terjadi kesalahan.");
      }
    });

    app.listen(port, () => {
      console.log(`SERVER WEB SUDAH DI PORT : ${port}`);
    });

  } catch (err) {
    console.error("❌ Gagal koneksi ke database:", err);
  }
}

startServer();
res.reder("tampil_data", {judul : "INI JUDUL dari express"});