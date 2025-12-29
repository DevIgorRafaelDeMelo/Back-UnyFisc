const db = require("../db/database");

function listarPrazosPagamento(callback) {
  db.all("SELECT * FROM prazos_pagamento", [], callback);
}

function inserirPrazoPagamento(prazo, callback) {
  const {
    descricao,
    dias_primeira_parcela,
    quantidade_parcelas,
    dias_proximas_parcelas,
    juros,
    multa,
    desconto,
    observacao,
  } = prazo;

  db.run(
    `INSERT INTO prazos_pagamento 
    (descricao, dias_primeira_parcela, quantidade_parcelas, dias_proximas_parcelas, juros, multa, desconto, observacao) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      descricao,
      dias_primeira_parcela,
      quantidade_parcelas,
      dias_proximas_parcelas,
      juros,
      multa,
      desconto,
      observacao,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID });
    }
  );
}

function atualizarPrazoPagamento(id, prazo, callback) {
  const {
    descricao,
    dias_primeira_parcela,
    quantidade_parcelas,
    dias_proximas_parcelas,
    juros,
    multa,
    desconto,
    observacao,
  } = prazo;

  db.run(
    `UPDATE prazos_pagamento 
     SET descricao = ?, dias_primeira_parcela = ?, quantidade_parcelas = ?, dias_proximas_parcelas = ?, juros = ?, multa = ?, desconto = ?, observacao = ? 
     WHERE id = ?`,
    [
      descricao,
      dias_primeira_parcela,
      quantidade_parcelas,
      dias_proximas_parcelas,
      juros,
      multa,
      desconto,
      observacao,
      id,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null);
    }
  );
}

function excluirPrazoPagamento(id, callback) {
  db.run("DELETE FROM prazos_pagamento WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarPrazosPagamento,
  inserirPrazoPagamento,
  atualizarPrazoPagamento,
  excluirPrazoPagamento,
};
