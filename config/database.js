const Database = require("better-sqlite3");

// Cria / abre o banco
const db = new Database("banco.db");

// Cria tabelas caso não existam
db.exec(`
CREATE TABLE IF NOT EXISTS metas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  acao TEXT NOT NULL,
  prazo TEXT NOT NULL,
  executor TEXT NOT NULL,
  responsavel TEXT NOT NULL,
  status INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL
);
`);

module.exports = db;
