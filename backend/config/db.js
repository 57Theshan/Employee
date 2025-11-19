import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();
export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

(async () => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    console.log("Connected to MySQL database! Test result:", rows[0].result);
  } catch (err) {
    console.error(" Database connection failed:", err);
  }
})();
