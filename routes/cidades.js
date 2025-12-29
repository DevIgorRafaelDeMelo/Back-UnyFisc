const express = require("express");
const router = express.Router();
const db = require("../../server/db/database");

router.get("/", (req, res) => {
  const query = "SELECT * FROM cidades";
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { nome, ibge, siafi, estado_nome, estado_sigla, estado_ibge, cep } =
    req.body;
  console.log(nome, ibge, siafi, estado_nome, estado_sigla, estado_ibge, cep);

  const query = `
    INSERT INTO cidades (
      nome, ibge, siafi, estado_nome, estado_sigla, estado_ibge, cep
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [nome, ibge, siafi, estado_nome, estado_sigla, estado_ibge, cep],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.status(201).json({
        id: this.lastID,
        nome,
        ibge,
        siafi,
        estado_nome,
        estado_sigla,
        estado_ibge,
        cep,
      });
    }
  );
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const query = `DELETE FROM cidades WHERE id = ?`;

  db.run(query, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    res.status(200).json({ message: "Cidade excluída com sucesso", id });
  });
});

module.exports = router;
