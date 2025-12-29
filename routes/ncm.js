const express = require("express");
const router = express.Router();
const db = require("../db/openfiscal");

router.get("/", (req, res) => {
  try {
    const resultado = db.prepare("SELECT * FROM ibpt_taxes LIMIT 100").all();
    res.json(resultado);
  } catch (err) {
    console.error("Erro ao buscar NCMs:", err);
    res.status(500).json({ error: "Erro ao buscar NCMs" });
  }
});

router.get("/ibpt-taxes", (req, res) => {
  try {
    const sql = `
      SELECT 
        ibpt.ncm,
        ibpt.descricao AS ibpt_descricao,
        ibpt.uf,
        ibpt.ex,
        ibpt.tipo,
        ibpt.aliqNacional,
        ibpt.aliqEstadual,
        ibpt.aliqMunicipal,
        ibpt.aliqImportado,
        ibpt.vigenciaInicio,
        ibpt.vigenciaFim,
        ibpt.chave,
        ibpt.versao,
        ibpt.fonte,
        cest.cest,
        cest.descricao AS cest_descricao
      FROM ibpt_taxes ibpt
      LEFT JOIN cest_data cest 
        ON ibpt.ncm = cest.ncm
      LIMIT 100;
    `;
    const resultado = db.prepare(sql).all();
    res.json(resultado);
  } catch (err) {
    console.error("Erro ao buscar ibpt_taxes com CEST:", err);
    res.status(500).json({ error: "Erro ao buscar ibpt_taxes com CEST" });
  }
});

router.get("/search", (req, res) => {
  try {
    const termo = req.query.q || "";
    const campo = req.query.campo || "ncm";
    const limit = parseInt(req.query.limit) || 50;

    let sqlCampo;
    if (campo === "ncm") sqlCampo = "ibpt.ncm";
    else if (campo === "descricao") sqlCampo = "ibpt.descricao";
    else if (campo === "cest") sqlCampo = "cest.cest";

    const sql = `
      SELECT 
        ibpt.ncm,
        ibpt.descricao AS ibpt_descricao,
        ibpt.uf,
        ibpt.aliqNacional,
        ibpt.aliqEstadual,
        ibpt.aliqMunicipal,
        ibpt.aliqImportado,
        cest.cest,
        cest.descricao AS cest_descricao
      FROM ibpt_taxes ibpt
      LEFT JOIN cest_data cest ON ibpt.ncm = cest.ncm
      WHERE ${sqlCampo} LIKE ?
      LIMIT ?
    `;

    const resultado = db.prepare(sql).all(`%${termo}%`, limit);
    res.json(resultado);
  } catch (err) {
    console.error("Erro ao buscar IBPT:", err);
    res.status(500).json({ error: "Erro ao buscar IBPT" });
  }
});

router.post("/cest", (req, res) => {
  try {
    const { cest, ncm, descricao } = req.body;

    if (!cest || !ncm) {
      return res.status(400).json({ error: "CEST e NCM são obrigatórios" });
    }

    const stmt = db.prepare(`
      INSERT INTO cest_data (cest, ncm, descricao)
      VALUES (?, ?, ?)
    `);

    stmt.run(cest, ncm, descricao);

    res.status(201).json({ message: "CEST cadastrado com sucesso!" });
  } catch (err) {
    console.error("Erro ao cadastrar CEST:", err);
    res.status(500).json({ error: "Erro ao cadastrar CEST" });
  }
});

router.post("/ibpt", (req, res) => {
  try {
    const {
      ncm,
      uf,
      ex,
      tipo,
      descricao,
      aliqNacional,
      aliqEstadual,
      aliqMunicipal,
      aliqImportado,
      vigenciaInicio,
      vigenciaFim,
      chave,
      versao,
      fonte,
    } = req.body;

    if (!ncm || !uf || !descricao) {
      return res
        .status(400)
        .json({ error: "NCM, UF e Descrição são obrigatórios" });
    }

    const stmt = db.prepare(`
      INSERT INTO ibpt_taxes (
        ncm, uf, ex, tipo, descricao,
        aliqNacional, aliqEstadual, aliqMunicipal, aliqImportado,
        vigenciaInicio, vigenciaFim, chave, versao, fonte
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      ncm,
      uf,
      ex,
      tipo,
      descricao,
      aliqNacional,
      aliqEstadual,
      aliqMunicipal,
      aliqImportado,
      vigenciaInicio,
      vigenciaFim,
      chave,
      versao,
      fonte
    );

    res.status(201).json({ message: "IBPT cadastrado com sucesso!" });
  } catch (err) {
    console.error("Erro ao cadastrar IBPT:", err);
    res.status(500).json({ error: "Erro ao cadastrar IBPT" });
  }
});

router.put("/ibpt/:ncm", (req, res) => {
  try {
    const { ncm } = req.params;
    const {
      uf,
      ex,
      tipo,
      descricao,
      aliqNacional,
      aliqEstadual,
      aliqMunicipal,
      aliqImportado,
      vigenciaInicio,
      vigenciaFim,
      chave,
      versao,
      fonte,
    } = req.body;

    if (!ncm) {
      return res.status(400).json({ error: "NCM é obrigatório." });
    }
    if (!uf) {
      return res.status(400).json({ error: "UF é obrigatório." });
    }
    if (!descricao) {
      return res.status(400).json({ error: "Descrição é obrigatória." });
    }

    const numericFields = {
      aliqNacional,
      aliqEstadual,
      aliqMunicipal,
      aliqImportado,
    };
    for (const [campo, valor] of Object.entries(numericFields)) {
      if (valor !== undefined && valor !== null && isNaN(parseFloat(valor))) {
        return res
          .status(400)
          .json({ error: `O campo ${campo} deve ser numérico.` });
      }
    }

    const stmt = db.prepare(`
      UPDATE ibpt_taxes
      SET uf=?, ex=?, tipo=?, descricao=?, aliqNacional=?, aliqEstadual=?, aliqMunicipal=?, aliqImportado=?, vigenciaInicio=?, vigenciaFim=?, chave=?, versao=?, fonte=?
      WHERE ncm=?
    `);

    const result = stmt.run(
      uf,
      ex,
      tipo,
      descricao,
      aliqNacional,
      aliqEstadual,
      aliqMunicipal,
      aliqImportado,
      vigenciaInicio,
      vigenciaFim,
      chave,
      versao,
      fonte,
      ncm
    );

    if (result.changes === 0) {
      return res
        .status(404)
        .json({ error: "NCM não encontrado para atualização." });
    }

    res.json({ message: "NCM atualizado com sucesso!" });
  } catch (err) {
    console.error("Erro ao atualizar IBPT:", err);
    res.status(500).json({ error: "Erro interno ao atualizar IBPT." });
  }
});
module.exports = router;
