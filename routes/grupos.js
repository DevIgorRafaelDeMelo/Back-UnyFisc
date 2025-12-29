const express = require("express");
const router = express.Router();
const {
  listarGrupos,
  buscarGrupoPorId,
  inserirGrupo,
  atualizarGrupo,
  excluirGrupo,
} = require("../models/grupoModels.js");

router.get("/", (req, res) => {
  listarGrupos((err, grupos) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar grupos" });
    res.json(grupos);
  });
});
router.get("/:id", (req, res) => {
  buscarGrupoPorId(req.params.id, (err, grupo) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar grupo" });
    if (!grupo) return res.status(404).json({ error: "Grupo não encontrado" });
    res.json(grupo);
  });
});

router.post("/", (req, res) => {
  inserirGrupo(req.body, (err, novoGrupo) => {
    if (err) return res.status(500).json({ error: "Erro ao criar grupo" });
    res.status(201).json(novoGrupo);
  });
});

router.put("/:id", (req, res) => {
  atualizarGrupo(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao atualizar grupo" });
    res.json({ message: "Grupo atualizado com sucesso" });
  });
});

router.delete("/:id", (req, res) => {
  excluirGrupo(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao remover grupo" });
    res.json({ message: "Grupo removido com sucesso" });
  });
});

module.exports = router;
