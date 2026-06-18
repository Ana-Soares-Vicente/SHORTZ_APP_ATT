require('dotenv').config();
const mysql = require('mysql');

const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  multipleStatements: true
});

conn.connect((err) => {
  if (err) { console.error('Erro ao conectar:', err.message); process.exit(1); }

  const sql = `
    SET FOREIGN_KEY_CHECKS = 0;
    DROP TABLE IF EXISTS follows;
    DROP TABLE IF EXISTS comments;
    DROP TABLE IF EXISTS likes;
    DROP TABLE IF EXISTS videos;
    DROP TABLE IF EXISTS users;
    SET FOREIGN_KEY_CHECKS = 1;
  `;

  conn.query(sql, (err) => {
    conn.end();
    if (err) { console.error('Erro ao apagar tabelas:', err.message); process.exit(1); }
    console.log('Todas as tabelas apagadas! Agora rode: npm start');
  });
});
