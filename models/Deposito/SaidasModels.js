const db = require("../../db/database");
const { removerItemEstoque } = require("../../db/FuncaoGlobal");

function listarSaidas(callback) {
  db.all("SELECT * FROM saidas_materiais ORDER BY id DESC", [], callback);
}

function listarSaidasPorEmpresa(empresaId, callback) {
  db.all(
    "SELECT * FROM saidas_materiais WHERE empresa_id = ? ORDER BY id DESC",
    [empresaId],
    callback
  );
}

function inserirSaida(dados, callback) {
  const {
    empresa_id,
    produto_id,
    quantidade,
    fornecedor_id,
    fornecedor,
    deposito_id,
    nome,
    dataSaida,
    status,
  } = dados;

  removerItemEstoque(deposito_id, produto_id, quantidade, (err, result) => {
    if (err) {
     
      return callback(new Error("Erro ao remover do estoque: " + err.message));
    }

    const sql = `
      INSERT INTO saidas_materiais 
      (empresa_id, produto_id, quantidade, fornecedor_id, fornecedor, deposito_id, nome, dataSaida, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        empresa_id,
        produto_id,
        quantidade,
        fornecedor_id,
        fornecedor,
        deposito_id,
        nome,
        dataSaida,
        status,
      ],
      function (err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID });
      }
    );
  });
}

function atualizarSaida(dados, callback) {
  const {
    id,
    empresa_id,
    produto_id,
    quantidade,
    fornecedor_id,
    fornecedor,
    deposito_id,
    nome,
    dataSaida,
    status,
  } = dados;

  const sql = `
    UPDATE saidas_materiais
    SET empresa_id = ?, produto_id = ?, quantidade = ?, fornecedor_id = ?, fornecedor = ?, deposito_id = ?, nome = ?, dataSaida = ?, status = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [
      empresa_id,
      produto_id,
      quantidade,
      fornecedor_id,
      fornecedor,
      deposito_id,
      nome,
      dataSaida,
      status,
      id,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null, { changes: this.changes });
    }
  );
}

function excluirSaida(id, callback) {
  db.run("DELETE FROM saidas_materiais WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null, { changes: this.changes });
  });
}

module.exports = {
  listarSaidas,
  listarSaidasPorEmpresa,
  inserirSaida,
  atualizarSaida,
  excluirSaida,
};
