import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// --- ADD THIS SECTION TO TEST THE CONNECTION ---
db.getConnection()
  .then(connection => {
    console.log("✅ SUCCESS: Connected to the MySQL database!");
    connection.release();
  })
  .catch(err => {
    console.error("❌ DATABASE ERROR: Could not connect to MySQL.");
    console.error("Reason:", err.message);
  });