const express = require("express");
const router = express.Router();
const Marca = require("../models/marcaModels");

// Listar todas as marcas
router.get("/", (req, res) => {
  Marca.listarMarcas((err, marcas) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar marcas" });
    res.json(marcas);
  });
});

// Buscar marca por ID
router.get("/:id", (req, res) => {
  Marca.buscarMarcaPorId(req.params.id, (err, marca) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar marca" });
    if (!marca) return res.status(404).json({ error: "Marca não encontrada" });
    res.json(marca);
  });
});

// Criar nova marca
router.post("/", (req, res) => {
  Marca.inserirMarca(req.body, (err, novaMarca) => {
    if (err) return res.status(500).json({ error: "Erro ao criar marca" });
    res.status(201).json(novaMarca);
  });
});

// Atualizar marca
router.put("/:id", (req, res) => {
  Marca.atualizarMarca(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao atualizar marca" });
    res.json({ message: "Marca atualizada com sucesso" });
  });
});

// Deletar marca
router.delete("/:id", (req, res) => {
  Marca.excluirMarca(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao remover marca" });
    res.json({ message: "Marca removida com sucesso" });
  });
});

module.exports = router;
