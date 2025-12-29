const express = require("express");
const router = express.Router();
const {
  listarSaidas,
  listarSaidasPorEmpresa,
  inserirSaida,
  atualizarSaida,
  excluirSaida,
} = require("../../models/Deposito/SaidasModels");

// Listar todas as saídas
router.get("/", (req, res) => {
  listarSaidas((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Listar saídas de uma empresa
router.get("/empresa/:empresaId", (req, res) => {
  listarSaidasPorEmpresa(req.params.empresaId, (err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

// Inserir nova saída
router.post("/", (req, res) => {
  inserirSaida(req.body, (err, result) => {
    if (err) {
      console.error("Erro ao inserir saída:", err);
      return res.status(500).json({ erro: "Erro ao cadastrar saída" });
    }
    res.status(201).json({
      mensagem: "Saída cadastrada com sucesso!",
      id: result.id,
    });
  });
});

// Atualizar saída
router.put("/:id", (req, res) => {
  const dadosAtualizados = { ...req.body, id: req.params.id };
  atualizarSaida(dadosAtualizados, (err, result) => {
    if (err) {
      console.error("Erro ao atualizar saída:", err);
      return res.status(500).json({ erro: "Erro ao atualizar saída" });
    }
    if (result.changes === 0) {
      return res.status(404).json({ erro: "Saída não encontrada" });
    }
    res.json({ mensagem: `Saída ${req.params.id} atualizada com sucesso!` });
  });
});

// Excluir saída
router.delete("/:id", (req, res) => {
  excluirSaida(req.params.id, (err, result) => {
    if (err) {
      console.error("Erro ao excluir saída:", err);
      return res.status(500).json({ erro: "Erro ao excluir saída" });
    }
    if (result.changes === 0) {
      return res.status(404).json({ erro: "Saída não encontrada" });
    }
    res.json({ mensagem: `Saída ${req.params.id} excluída com sucesso!` });
  });
});

module.exports = router;
