const express = require("express");
const app = express();
const port = 3400;

// Simpan data user sementara di array (simulasi database)
const users = [];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/produk/:data", (req, res) => {
    res.send("HALAMAN LOGIN");
});

app.get('/register', function (req, res) {
    res.send(`
    <form action='/register' method='post'>
        <h1>HALAMAN REGISTER</h1>
        <div>
        Email
            <input type='text' name='alamat_email' />
        </div>

        <div>
        Password
            <input type='text' name='password' />
        </div>

        <div>
        Username
            <input type='text' name='name' />
        </div>

        <div>
        Umur
            <input type='text' name='umur' />
        </div>

        <button type='submit'>REGISTER</button>
    </form>
    `);
});

app.post('/register', function (req, res) {
    const { alamat_email, password, name, umur } = req.body;

    // Cek apakah user dengan email atau username yang sama sudah ada
    const existingUser = users.find(user =>
        user.alamat_email === alamat_email || user.name === name
    );

    if (existingUser) {
        res.send("Password atau username Anda salah!");
    } else {
        // Simpan data ke array
        users.push({ alamat_email, password, name, umur });

        res.send(`
            HALAMAN UNTUK MEMPROSES DATA

            <p>Email : ${alamat_email}</p>
            <p>Password : ${password}</p>
            <p>Username : ${name}</p>
            <p>Umur : ${umur}</p>
        `);
    }
});

app.listen(port, () => {
    console.log(`SERVER WEB SUDAH DI PORT : ${port}`);
});
