const db = require('../config/database');

module.exports = {
  criar(usuario) {
    const stmt = db.prepare(`
      INSERT INTO usuarios (nome, email, senha)
      VALUES (?, ?, ?)
    `);
    const info = stmt.run(usuario.nome, usuario.email, usuario.senha);
    return { id: info.lastInsertRowid, ...usuario };
  },

  listar() {
    return db.prepare(`SELECT id, nome, email FROM usuarios ORDER BY nome ASC`).all();
  },

  buscarPorId(id) {
    return db.prepare(`SELECT id, nome, email FROM usuarios WHERE id = ?`).get(id);
  },

  buscarPorEmail(email) {
    // retornamos também a senha aqui porque é necessária para autenticação
    return db.prepare(`SELECT * FROM usuarios WHERE email = ?`).get(email);
  },

  atualizar(id, dados) {
    const stmt = db.prepare(`
      UPDATE usuarios SET nome=?, email=?, senha=? WHERE id=?
    `);
    stmt.run(dados.nome, dados.email, dados.senha, id);
    return this.buscarPorId(id);
  },

  deletar(id) {
    return db.prepare(`DELETE FROM usuarios WHERE id=?`).run(id);
  }
};
