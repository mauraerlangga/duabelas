const experess = require('express');
const app = experess();
let ejs = require('ejs');

app.set('view engine', 'ejs');
app.get('/form', function(req, res){

    res.render('tampil_data');
});

app.get('/kontak', function(req, res){
    let github = "ini Github saya"; 
    let linkin = "ini linkin saya"; 
    let youtube = "ini youtibe saya"; 

    res.render('kontak', {"judul" : "Halaman kontak", 'github': github, 'linkin': linkin, 'youtube': youtube });
});

app.get('/data_siswa', function(req, res){
    let siswa = [
        { "nama": "maura", "kelas": "XII RPL 1" },
        { "nama": "mor", "kelas": "XII RPL 1" },
        { "nama": "mau", "kelas": "XII RPL 1" },
    ]

    res.render('data_siswa', {data : siswa });
});

app.get('/datajurusan', function(req, res){
    let jurusan = [ "RPL", "TKJ", "TKR", "TM" ];

    res.render('jurusan', {data : jurusan });
});

app.listen(3000, () => {
    console.log('Server berjalan pada port http://localhost:3000');
});