import mysql from 'mysql2/promise';

// Create the connection to database
const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'test',
});

// A simple SELECT query
app.get("/contoh", async function(req, res){
  const [results, fields] = await connection.query(
  connection.query("insert into login"))
});

res.reder("tampil_data", {judul : "INI JUDUL dari express"});