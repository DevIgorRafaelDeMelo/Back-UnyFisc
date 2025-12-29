const express = require("express");
const router = express.Router();
const { listarEstoques } = require("../models/estoqueModel");

router.get("/", (req, res) => {
  listarEstoques((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

module.exports = router;
