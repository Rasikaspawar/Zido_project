const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'cdac', // ← your MySQL password
  database: 'zidio_internship' // ✅ updated DB name
});

db.connect(err => {
  if (err) {
    console.log('❌ Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL: zidio_internship');
  }
});

module.exports = db;
