const db = require("../db/database");

function listarMarcas(callback) {
  db.all("SELECT * FROM marcas", [], callback);
}

function buscarMarcaPorId(id, callback) {
  const parsedId = parseInt(id, 10);
  db.get("SELECT * FROM marcas WHERE id = ?", [parsedId], (err, row) => {
    callback(err, row);
  });
}

function inserirMarca(marca, callback) {
  db.run(
    "INSERT INTO marcas (nome) VALUES (?)",
    [marca.nome || ""],
    function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID, nome: marca.nome });
    }
  );
}

function atualizarMarca(id, marca, callback) {
  db.run(
    "UPDATE marcas SET nome = ? WHERE id = ?",
    [marca.nome, id],
    function (err) {
      if (err) return callback(err);
      callback(null);
    }
  );
}

function excluirMarca(id, callback) {
  db.run("DELETE FROM marcas WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarMarcas,
  buscarMarcaPorId,
  inserirMarca,
  atualizarMarca,
  excluirMarca,
};
