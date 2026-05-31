'use strict';

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT, 10) || 10,
  waitForConnections: true,
  queueLimit: 0,
  charset: 'utf8mb4',
});

async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('[DB] ✅ Conexión al pool MySQL (ProviEmplea) establecida correctamente.');
    connection.release();
  } catch (error) {
    console.error('[DB] ❌ Error al conectar con la base de datos:', error.message);
    process.exit(1);
  }
}

module.exports = { pool, testConnection };