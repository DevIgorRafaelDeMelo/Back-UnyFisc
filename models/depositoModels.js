const db = require("../db/database");

// Listar depósitos
function listarDepositos(empresaId, callback) {
  db.all("SELECT * FROM depositos WHERE empresa_id = ?", [empresaId], callback);
}

// Inserir depósito
function inserirDeposito(deposito, callback) {
  const { nome, endereco, responsavel, empresa_id } = deposito;
  db.run(
    "INSERT INTO depositos (nome, endereco, responsavel, empresa_id, ativo) VALUES (?, ?, ?, ?, 1)",
    [nome, endereco, responsavel, empresa_id],
    function (err) {
      callback(err, { id: this.lastID });
    }
  );
}

// Excluir depósito
function excluirDeposito(id, callback) {
  db.run("DELETE FROM depositos WHERE id = ?", [id], function (err) {
    callback(err, { changes: this.changes });
  });
}

// Ativar/Desativar depósito
function atualizarStatusDeposito(id, ativo, callback) {
  db.run(
    "UPDATE depositos SET ativo = ? WHERE id = ?",
    [ativo, id],
    function (err) {
      callback(err, { changes: this.changes });
    }
  );
}

module.exports = {
  listarDepositos,
  inserirDeposito,
  excluirDeposito,
  atualizarStatusDeposito,
};
