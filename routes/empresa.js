const express = require("express");
const router = express.Router();
const {
  listarEmpresas,
  inserirEmpresa,
  ativarEmpresa,
  buscarEmpresaPorId,
  atualizarEmpresa,
} = require("../models/empresa");

router.get("/", (req, res) => {
  listarEmpresas((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  inserirEmpresa(req.body, (err, result) => {
    if (err) {
      console.error("Erro ao inserir empresa:", err);
      return res.status(500).json({ erro: "Erro ao cadastrar empresa" });
    }

    res.status(201).json({
      mensagem: "Empresa cadastrada com sucesso!",
      id: result.id,
    });
  });
});

router.put("/:id/ativar", (req, res) => {
  const { id } = req.params;

  ativarEmpresa(id, (err, result) => {
    if (err) {
      console.error("Erro ao ativar empresa:", err);
      return res.status(500).json({ erro: "Erro ao ativar empresa" });
    }

    res.json({
      mensagem: `Empresa ${id} ativada e todas as outras desativadas`,
      changes: result.changes,
    });
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  buscarEmpresaPorId(id, (err, empresa) => {
    if (err) {
      console.error("Erro ao buscar empresa:", err);
      return res.status(500).json({ erro: "Erro interno no servidor" });
    }

    if (!empresa) {
      return res.status(404).json({ erro: "Empresa não encontrada" });
    }

    res.json(empresa);
  });
});

router.put("/:id", (req, res) => {
  console.log(req);
  const { id } = req.params;
  const dadosAtualizados = { ...req.body, id };

  atualizarEmpresa(dadosAtualizados, (err, result) => {
    if (err) {
      console.error("Erro ao atualizar empresa:", err);
      return res.status(500).json({ erro: "Erro ao atualizar empresa" });
    }

    if (result.changes === 0) {
      return res.status(404).json({ erro: "Empresa não encontrada" });
    }

    res.json({
      mensagem: `Empresa ${id} atualizada com sucesso!`,
    });
  });
});

module.exports = router;
