const express = require("express");
const router = express.Router();
const {
  listarDocumentos,
  inserirDocumento,
  excluirDocumento,
  listarDocumentoAtivo,
} = require("../models/Empresa/documentos");

// Listar documentos de uma empresa
router.get("/:empresaId", (req, res) => {
  listarDocumentos(req.params.empresaId, (err, docs) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(docs);
  });
});

// Inserir documento
router.post("/", (req, res) => {
  inserirDocumento(req.body, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json({ mensagem: "Documento inserido com sucesso!", id: result.id });
  });
});

// Excluir documento
router.delete("/:id", (req, res) => {
  excluirDocumento(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json({
      mensagem: "Documento excluído com sucesso!",
      changes: result.changes,
    });
  });
});

router.get("/:empresaId/:tipoDocumento", (req, res) => {
  const { empresaId, tipoDocumento } = req.params;

  listarDocumentoAtivo(empresaId, tipoDocumento, (err, doc) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!doc)
      return res.status(404).json({ mensagem: "Documento não encontrado" });
    res.json(doc);
  });
});

module.exports = router;
