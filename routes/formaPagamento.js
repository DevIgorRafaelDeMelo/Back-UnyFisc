const express = require("express");
const router = express.Router();

const {
  listarPrazosPagamento,
  inserirPrazoPagamento,
  atualizarPrazoPagamento,
  excluirPrazoPagamento,
} = require("../models/formasPagamentoModel");

router.get("/", (req, res) => {
  listarPrazosPagamento((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const {
    descricao,
    dias_primeira_parcela,
    quantidade_parcelas,
    dias_proximas_parcelas,
    juros,
    multa,
    desconto,
    observacao,
  } = req.body;

  if (!descricao)
    return res.status(400).json({ error: "Descrição é obrigatória" });

  inserirPrazoPagamento(
    {
      descricao,
      dias_primeira_parcela,
      quantidade_parcelas,
      dias_proximas_parcelas,
      juros,
      multa,
      desconto,
      observacao,
    },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json(result);
    }
  );
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const dados = req.body;

  atualizarPrazoPagamento(id, dados, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Prazo atualizado com sucesso" });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  excluirPrazoPagamento(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Prazo excluído com sucesso" });
  });
});

module.exports = router;
