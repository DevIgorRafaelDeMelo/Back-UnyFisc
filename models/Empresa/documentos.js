const db = require("../../db/database");

function listarDocumentos(empresaId, callback) {
  db.all(
    "SELECT * FROM documentos WHERE empresa_id = ?",
    [empresaId],
    callback
  );
}

function inserirDocumento(doc, callback) {
  const { empresa_id, tipoDocumento, serie, numeracao } = doc;

  if (!empresa_id || !tipoDocumento || !serie || !numeracao) {
    return callback(new Error("Todos os campos são obrigatórios"));
  }

  db.run(
    `INSERT INTO documentos (empresa_id, tipoDocumento, serie, numeracao)
     VALUES (?, ?, ?, ?)`,
    [empresa_id, tipoDocumento, serie, numeracao],
    function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID });
    }
  );
}

function excluirDocumento(id, callback) {
  db.run("DELETE FROM documentos WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null, { changes: this.changes });
  });
}

function listarDocumentoAtivo(empresaId, tipoDocumento, callback) {
  db.get(
    "SELECT * FROM documentos WHERE empresa_id = ? AND tipoDocumento = ? ORDER BY id DESC LIMIT 1",
    [empresaId, tipoDocumento],
    callback
  );
}
module.exports = {
  listarDocumentos,
  inserirDocumento,
  excluirDocumento,
  listarDocumentoAtivo,
};
