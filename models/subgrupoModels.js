const db = require("../db/database");

function listarSubgrupos(callback) {
  db.all("SELECT * FROM subgrupos", [], callback);
}

function buscarSubgrupoPorId(id, callback) {
  const parsedId = parseInt(id, 10);
  db.get("SELECT * FROM subgrupos WHERE id = ?", [parsedId], (err, row) => {
    callback(err, row);
  });
}

function inserirSubgrupo(subgrupo, callback) {
  // Verifica se já existe subgrupo com o mesmo nome
  db.get(
    "SELECT id FROM subgrupos WHERE LOWER(nome) = LOWER(?)",
    [subgrupo.nome],
    function (err, row) {
      if (err) return callback(err);

      if (row) {
        return callback(new Error("Já existe um subgrupo com essa descrição."));
      }

      db.run(
        "INSERT INTO subgrupos (nome, grupo_id) VALUES (?, ?)",
        [subgrupo.nome || "", subgrupo.grupo_id || null],
        function (err) {
          if (err) return callback(err);
          callback(null, {
            id: this.lastID,
            nome: subgrupo.nome,
            grupo_id: subgrupo.grupo_id,
          });
        }
      );
    }
  );
}

function atualizarSubgrupo(id, subgrupo, callback) {
  db.get(
    "SELECT id FROM subgrupos WHERE LOWER(nome) = LOWER(?) AND id != ?",
    [subgrupo.nome, id],
    function (err, row) {
      if (err) return callback(err);

      if (row) {
        return callback(
          new Error("Já existe outro subgrupo com essa descrição.")
        );
      }

      db.run(
        "UPDATE subgrupos SET nome = ?, grupo_id = ? WHERE id = ?",
        [subgrupo.nome, subgrupo.grupo_id, id],
        function (err) {
          if (err) return callback(err);

          db.get("SELECT * FROM subgrupos WHERE id = ?", [id], (err2, row2) => {
            if (err2) return callback(err2);
            callback(null, row2);
          });
        }
      );
    }
  );
}

function excluirSubgrupo(id, callback) {
  db.run("DELETE FROM subgrupos WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarSubgrupos,
  buscarSubgrupoPorId,
  inserirSubgrupo,
  atualizarSubgrupo,
  excluirSubgrupo,
};
