const express = require("express");
const router = express.Router();
const { inserirNota } = require("../../models/NFe/notas");

router.post("/", (req, res) => {
  inserirNota(req.body, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res
      .status(201)
      .json({ mensagem: "Nota salva com sucesso!", id: result.id });
  });
});

router.get("/", (req, res) => {
  const db = require("../models/db");
  db.all("SELECT * FROM notas", [], (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

module.exports = router;
