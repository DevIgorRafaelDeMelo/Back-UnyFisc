const express = require("express");
const router = express.Router();
const {
  inserirNaturezaOperacao,
  listarNaturezasOperacao,
  atualizarNaturezaOperacao,
} = require("../models/naturezaOperacaoModel");

router.post("/", (req, res) => {
  const dados = req.body;

  if (!dados.cfop || !dados.descricao) {
    return res.status(400).send("CFOP e descrição são obrigatórios");
  }

  inserirNaturezaOperacao(dados, (err) => {
    if (err) return res.status(500).send("Erro ao salvar natureza de operação");
    res.status(201).send("Natureza de operação salva com sucesso");
  });
});

router.get("/", (req, res) => {
  listarNaturezasOperacao((err, naturezas) => {
    if (err) return res.status(500).send("Erro ao buscar naturezas");
    res.status(200).json(naturezas);
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const dados = req.body;

  if (!id) return res.status(400).send("ID é obrigatório");

  atualizarNaturezaOperacao(id, dados, (err) => {
    if (err)
      return res.status(500).send("Erro ao atualizar natureza de operação");
    res.status(200).send("Natureza de operação atualizada com sucesso");
  });
});

module.exports = router;
