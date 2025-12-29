const db = require("../db/database");

function inserirNaturezaOperacao(dados, callback) {
  console.log(dados);
  const query = `
    INSERT INTO natureza_operacao (
      cfop, cfop_sufixo, descricao, tipo_operacao, finalidade, indicador_presenca,
      csosn, cst, origem, modalidade_icms, aliquota_icms,
      cst_pis, cst_cofins, cst_ipi, aliquota_ipi, aliquota_st,
      aliquota_csosn, aliquota_iss, cst_iss
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    dados.cfop,
    dados.cfopSufixo,
    dados.descricao,
    dados.tipoOperacao,
    dados.finalidade,
    dados.indicadorPresenca,
    dados.csosn,
    dados.cst,
    dados.origem,
    dados.modalidadeIcms,
    Number(dados.aliquotaIcms),
    dados.cstPis,
    dados.cstCofins,
    dados.cstIpi,
    Number(dados.aliquotaIpi),
    Number(dados.aliquotaSt),
    Number(dados.aliquotaCsosn),
    Number(dados.aliquotaIss),
    dados.cstIss,
  ];

  db.run(query, values, (err) => {
    if (err) {
      console.error("Erro ao inserir natureza_operacao:", err);
      return callback(err);
    }
    callback(null);
  });
}

function listarNaturezasOperacao(callback) {
  db.all("SELECT * FROM natureza_operacao", callback);
}

function atualizarNaturezaOperacao(id, dados, callback) {
  const {
    cfop,
    cfopSufixo,
    descricao,
    tipoOperacao,
    finalidade,
    indicadorPresenca,
    csosn,
    cst,
    origem,
    modalidadeIcms,
    aliquotaIcms,
    cstPis,
    cstCofins,
    cstIpi,
    aliquotaIpi,
    aliquotaSt,
    aliquotaCsosn,
    aliquotaIss,
    cstIss,
  } = dados;

  const query = `
    UPDATE natureza_operacao SET
      cfop = ?, cfop_sufixo = ?, descricao = ?, tipo_operacao = ?, finalidade = ?, indicador_presenca = ?,
      csosn = ?, cst = ?, origem = ?, modalidade_icms = ?, aliquota_icms = ?,
      cst_pis = ?, cst_cofins = ?, cst_ipi = ?, aliquota_ipi = ?, aliquota_st = ?,
      aliquota_csosn = ?, aliquota_iss = ?, cst_iss = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [
      cfop,
      cfopSufixo,
      descricao,
      tipoOperacao,
      finalidade,
      indicadorPresenca,
      csosn,
      cst,
      origem,
      modalidadeIcms,
      aliquotaIcms,
      cstPis,
      cstCofins,
      cstIpi,
      aliquotaIpi,
      aliquotaSt,
      aliquotaCsosn,
      aliquotaIss,
      cstIss,
      id,
    ],
    callback
  );
}

function buscarCFOPPorId(id, callback) {
  const query = "SELECT * FROM natureza_operacao WHERE id = ?";
  db.get(query, [id], (err, row) => {
    if (err) return callback(err);
    if (!row) return callback(null, null);
    callback(null, row);
  });
}

module.exports = {
  inserirNaturezaOperacao,
  listarNaturezasOperacao,
  atualizarNaturezaOperacao,
  buscarCFOPPorId,
};
