const express = require("express");
const router = express.Router();
const db = require("../db/database");

// Listar clientes que são transportadoras
router.get("/", (req, res) => {
  const query = `
  SELECT cl.*
  FROM clientes cl
  WHERE cl.tipos LIKE '%transportadora%'
`;
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Erro ao buscar transportadoras:", err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

module.exports = router;
