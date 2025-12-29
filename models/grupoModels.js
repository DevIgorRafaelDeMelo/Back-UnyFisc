const db = require("../db/database");

function listarGrupos(callback) {
  db.all("SELECT * FROM grupos", [], callback);
}

function buscarGrupoPorId(id, callback) {
  const parsedId = parseInt(id, 10);
  db.get("SELECT * FROM grupos WHERE id = ?", [parsedId], (err, row) => {
    callback(err, row);
  });
}

function inserirGrupo(grupo, callback) {
  console.log(grupo);
  db.run(
    "INSERT INTO grupos (nome) VALUES (?)",
    [grupo.nome || ""],
    function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID, nome: grupo.nome });
    }
  );
}

function atualizarGrupo(id, grupo, callback) {
  db.run(
    "UPDATE grupos SET nome = ? WHERE id = ?",
    [grupo.nome, id],
    function (err) {
      if (err) return callback(err);
      callback(null);
    }
  );
}

function excluirGrupo(id, callback) {
  db.run("DELETE FROM grupos WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarGrupos,
  buscarGrupoPorId,
  inserirGrupo,
  atualizarGrupo,
  excluirGrupo,
};
