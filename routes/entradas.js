const express = require("express");
const router = express.Router();
const {
  listarEntradas,
  listarEntradasPorEmpresa,
  inserirEntrada,
  atualizarEntrada,
  excluirEntrada,
} = require("../models/entradas");


// Listar todas as entradas
router.get("/", (req, res) => {
  listarEntradas((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Listar entradas de uma empresa
router.get("/empresa/:empresaId", (req, res) => {
  listarEntradasPorEmpresa(req.params.empresaId, (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Inserir nova entrada
router.post("/", (req, res) => {
  inserirEntrada(req.body, (err, result) => {
    if (err) {
      console.error("Erro ao inserir entrada:", err);
      return res.status(500).json({ erro: "Erro ao cadastrar entrada" });
    }
    res.status(201).json({
      mensagem: "Entrada cadastrada com sucesso!",
      id: result.id,
    });
  });
});

// Atualizar entrada
router.put("/:id", (req, res) => {
  const dadosAtualizados = { ...req.body, id: req.params.id };
  atualizarEntrada(dadosAtualizados, (err, result) => {
    if (err) {
      console.error("Erro ao atualizar entrada:", err);
      return res.status(500).json({ erro: "Erro ao atualizar entrada" });
    }
    if (result.changes === 0) {
      return res.status(404).json({ erro: "Entrada não encontrada" });
    }
    res.json({ mensagem: `Entrada ${req.params.id} atualizada com sucesso!` });
  });
});

// Excluir entrada
router.delete("/:id", (req, res) => {
  excluirEntrada(req.params.id, (err, result) => {
    if (err) {
      console.error("Erro ao excluir entrada:", err);
      return res.status(500).json({ erro: "Erro ao excluir entrada" });
    }
    if (result.changes === 0) {
      return res.status(404).json({ erro: "Entrada não encontrada" });
    }
    res.json({ mensagem: `Entrada ${req.params.id} excluída com sucesso!` });
  });
});

module.exports = router;
