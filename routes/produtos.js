const express = require("express");
const router = express.Router();
const {
  inserirProduto,
  listarProdutos,
  atualizarProduto,
  buscarProdutoPorId,
} = require("../models/produtosModel");

router.post("/", (req, res) => {
  inserirProduto(req.body, (err, result) => {
    if (err) {
      console.error("Erro ao inserir produto:", err);

      return res.status(400).json({ erro: err.message });
    }
    res.status(201).json({
      message: "Produto salvo com sucesso",
      id: result.id,
    });
  });
});

router.get("/", (req, res) => {
  listarProdutos((err, produtos) => {
    if (err) {
      console.error("Erro ao listar produtos:", err);
      return res.status(500).send("Erro ao buscar produtos");
    }
    res.json(produtos);
  });
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  buscarProdutoPorId(id, (err, produto) => {
    if (err) {
      console.error("Erro ao buscar produto:", err);
      return res.status(500).send("Erro ao buscar produto");
    }
    if (!produto) {
      return res.status(404).send("Produto não encontrado");
    }
    res.json(produto);
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  atualizarProduto(id, req.body, (err) => {
    if (err) {
      console.error("Erro ao atualizar produto:", err);
      return res.status(500).send("Erro ao atualizar produto");
    }
    res.status(200).send("Produto atualizado com sucesso");
  });
});

module.exports = router;
