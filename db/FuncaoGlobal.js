const db = require("./database");

function adicionarItemEstoque(deposito_id, produto_id, quantidade, callback) {
  const sql = `
    INSERT INTO estoque (deposito_id, produto_id, quantidade)
    VALUES (?, ?, ?)
    ON CONFLICT(deposito_id, produto_id)
    DO UPDATE SET quantidade = quantidade + excluded.quantidade
  `;

  db.run(sql, [deposito_id, produto_id, quantidade], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { changes: this.changes, lastID: this.lastID });
  });
}

function removerItemEstoque(deposito_id, produto_id, quantidade, callback) {
  const sql = `
    INSERT INTO estoque (deposito_id, produto_id, quantidade)
    VALUES (?, ?, ?)
    ON CONFLICT(deposito_id, produto_id)
    DO UPDATE SET quantidade = quantidade - excluded.quantidade
  `;

  db.run(sql, [deposito_id, produto_id, quantidade], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { changes: this.changes, lastID: this.lastID });
  });
}

module.exports = { adicionarItemEstoque, removerItemEstoque };
