const express = require("express");
const router = express.Router();
const {
  listarDepositos,
  inserirDeposito,
  excluirDeposito,
  atualizarStatusDeposito,
} = require("../models/depositoModels");

// Listar depósitos de uma empresa
router.get("/:empresaId", (req, res) => {
  listarDepositos(req.params.empresaId, (err, deps) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(deps);
  });
});

// Inserir depósito
router.post("/", (req, res) => {
  inserirDeposito(req.body, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json({ mensagem: "Depósito inserido com sucesso!", id: result.id });
  });
});

// Excluir depósito
router.delete("/:id", (req, res) => {
  excluirDeposito(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json({
      mensagem: "Depósito excluído com sucesso!",
      changes: result.changes,
    });
  });
});

// Ativar/Desativar depósito
router.put("/:id/status", (req, res) => {
  atualizarStatusDeposito(req.params.id, req.body.ativo, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json({
      mensagem: `Depósito ${
        req.body.ativo ? "ativado" : "desativado"
      } com sucesso!`,
      changes: result.changes,
    });
  });
});

module.exports = router;
