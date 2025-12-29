const express = require("express");
const router = express.Router();
const Usuario = require("../models/usuariosModels");

router.get("/", (req, res) => {
  Usuario.listarUsuarios((err, usuarios) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar usuários" });
    res.json(usuarios);
  });
});

router.get("/:id", (req, res) => {
  Usuario.buscarUsuarioPorId(req.params.id, (err, usuario) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar usuário" });
    if (!usuario)
      return res.status(404).json({ error: "Usuário não encontrado" });
    res.json(usuario);
  });
});

router.post("/", (req, res) => {
  Usuario.inserirUsuario(req.body, (err, novoUsuario) => {
    if (err) {
      console.error("Erro ao criar usuário:", err);
      return res.status(500).json({ error: "Erro ao criar usuário" });
    }
    res.status(201).json(novoUsuario);
  });
});

router.put("/:id", (req, res) => {
  Usuario.atualizarUsuario(req.params.id, req.body, (err) => {
    if (err)
      return res.status(500).json({ error: "Erro ao atualizar usuário" });
    res.json({ message: "Usuário atualizado com sucesso" });
  });
});

router.delete("/:id", (req, res) => {
  Usuario.excluirUsuario(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Erro ao remover usuário" });
    res.json({ message: "Usuário removido com sucesso" });
  });
});

module.exports = router;
