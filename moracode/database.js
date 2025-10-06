// Get the client
import mysql from 'mysql2/promise';

// Create the connection to database
const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'login_maur'
});

try {
  const [rows, fields] = await connection.query(
    'SELECT * FROM biodata');
    console.log(rows);
  } catch (err){
    console.error('Error', err);
  }