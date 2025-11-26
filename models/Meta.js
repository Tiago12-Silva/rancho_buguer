const db = require('../config/database');

module.exports = {
  criar(meta) {
    const stmt = db.prepare(`
      INSERT INTO metas (acao, prazo, executor, responsavel, status)
      VALUES (?, ?, ?, ?, ?)
    `);
    const info = stmt.run(
      meta.acao,
      meta.prazo,
      meta.executor,
      meta.responsavel,
      meta.status ? 1 : 0
    );
    return { id: info.lastInsertRowid, ...meta };
  },

  listar() {
    return db.prepare(`SELECT * FROM metas ORDER BY prazo ASC`).all();
  },

  buscarPorId(id) {
    return db.prepare(`SELECT * FROM metas WHERE id = ?`).get(id);
  },

  atualizar(id, dados) {
    const stmt = db.prepare(`
      UPDATE metas SET acao=?, prazo=?, executor=?, responsavel=?, status=?
      WHERE id=?
    `);

    stmt.run(
      dados.acao,
      dados.prazo,
      dados.executor,
      dados.responsavel,
      dados.status ? 1 : 0,
      id
    );

    return this.buscarPorId(id);
  },

  deletar(id) {
    return db.prepare(`DELETE FROM metas WHERE id=?`).run(id);
  }
};
