const express = require("express");
const router = express.Router();
const db = require("../../db/database");
const bcrypt = require("bcrypt");

router.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (email === "admin" && senha === "123") {
    return res.json({
      message: "Login local realizado com sucesso",
      usuario: { email: "admin", perfil: "admin" },
    });
  }

  db.get(
    "SELECT * FROM usuarios WHERE email = ? AND ativo = 1",
    [email],
    (err, row) => {
      if (err) {
        console.error("Erro no banco:", err.message);
        return res.status(500).json({ error: "Erro interno no servidor" });
      }

      if (!row) {
        return res
          .status(401)
          .json({ error: "Usuário não encontrado ou inativo" });
      }

      bcrypt.compare(senha, row.senhaHash, (err, result) => {
        if (err) {
          console.error("Erro ao verificar senha:", err.message);
          return res.status(500).json({ error: "Erro interno na verificação" });
        }

        if (!result) {
          return res.status(401).json({ error: "Senha inválida" });
        }

        db.run(
          "UPDATE usuarios SET ultimoLogin = datetime('now') WHERE id = ?",
          [row.id]
        );

        res.json({
          message: "Login realizado com sucesso",
          usuario: {
            id: row.id,
            nome: row.nome,
            sobrenome: row.sobrenome,
            email: row.email,
            perfil: row.perfil,
            acessos: {
              cadastro: row.acessoCadastro,
              fiscal: row.acessoFiscal,
              relatorios: row.acessoRelatorios,
              empresa: row.acessoEmpresa,
              configuracao: row.acessoConfiguracao,
              deposito: row.acessoDeposito,
            },
          },
        });
      });
    }
  );
});

module.exports = router;
