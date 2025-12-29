const express = require("express");
const router = express.Router();
const {
  inserirCliente,
  listarClientes,
  buscarClientePorId,
  atualizarCliente,
} = require("../models/clientesModel");

router.post("/", (req, res) => {
  inserirCliente(req.body, (err, resultado) => {
    if (err) {
      console.error("Erro ao salvar cliente:", err);
      return res.status(400).json({ error: err.message });
    }
    res
      .status(200)
      .json({ message: "Cliente salvo com sucesso", id: resultado.id });
  });
});

router.get("/", (req, res) => {
  listarClientes((err, clientes) => {
    if (err) {
      console.error("Erro ao buscar clientes:", err);
      return res.status(500).json({ error: "Erro ao buscar clientes" });
    }
    res.json(clientes);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  buscarClientePorId(id, (err, cliente) => {
    if (err) {
      console.error("Erro ao buscar cliente:", err);
      return res.status(500).json({ error: "Erro ao buscar cliente" });
    }
    if (!cliente) {
      return res.status(404).json({ error: "Cliente não encontrado" });
    }
    res.json(cliente);
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  atualizarCliente(id, req.body, (err) => {
    if (err) {
      console.error("Erro ao atualizar cliente:", err);
      return res.status(500).json({ error: "Erro ao atualizar cliente" });
    }
    res.json({ message: "Cliente atualizado com sucesso" });
  });
});

module.exports = router;
