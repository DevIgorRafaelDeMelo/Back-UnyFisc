const express = require("express");
const router = express.Router();
const Subgrupo = require("../models/subgrupoModels");

router.get("/", (req, res) => {
  Subgrupo.listarSubgrupos((err, subgrupos) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar subgrupos" });
    res.json(subgrupos);
  });
});

router.get("/:id", (req, res) => {
  Subgrupo.buscarSubgrupoPorId(req.params.id, (err, subgrupo) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar subgrupo" });
    if (!subgrupo)
      return res.status(404).json({ error: "Subgrupo não encontrado" });
    res.json(subgrupo);
  });
});

router.post("/", (req, res) => {
  Subgrupo.inserirSubgrupo(req.body, (err, novoSubgrupo) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.status(201).json(novoSubgrupo);
  });
});

router.put("/:id", (req, res) => {
  Subgrupo.atualizarSubgrupo(req.params.id, req.body, (err, atualizado) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    res.json(atualizado);
  });
});

router.delete("/:id", (req, res) => {
  Subgrupo.excluirSubgrupo(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao remover subgrupo" });
    res.json({ message: "Subgrupo removido com sucesso" });
  });
});

module.exports = router;
