const db = require("../db/database");

const { adicionarItemEstoque } = require("../db/FuncaoGlobal");

function listarEntradas(callback) {
  db.all("SELECT * FROM entradas_materiais ORDER BY id DESC", [], callback);
}

function listarEntradasPorEmpresa(empresaId, callback) {
  db.all(
    "SELECT * FROM entradas_materiais WHERE empresa_id = ? ORDER BY id DESC",
    [empresaId],
    callback
  );
}

function inserirEntrada(dados, callback) {
  const {
    empresa_id,
    produto_id,
    quantidade,
    fornecedor_id,
    fornecedor,
    deposito_id,
    nome,
    dataEntrada,
    status,
  } = dados;

  adicionarItemEstoque(deposito_id, produto_id, quantidade, (err, result) => {
    if (err) return callback(err);

    const sql = `
      INSERT INTO entradas_materiais 
      (empresa_id, produto_id, quantidade, fornecedor_id, fornecedor, deposito_id, nome, dataEntrada, status)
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
        dataEntrada,
        status,
      ],
      function (err) {
        callback(err, { id: this.lastID });
      }
    );
  });
}

function atualizarEntrada(dados, callback) {
  const {
    id,
    empresa_id,
    produto_id,
    quantidade,
    fornecedor_id,
    fornecedor,
    deposito_id,
    nome,
    dataEntrada,
    status,
  } = dados;

  const sql = `
    UPDATE entradas_materiais
    SET empresa_id = ?, produto_id = ?, quantidade = ?, fornecedor_id = ?, fornecedor = ?, deposito_id = ?, nome = ?, dataEntrada = ?, status = ?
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
      dataEntrada,
      status,
      id,
    ],
    function (err) {
      callback(err, { changes: this.changes });
    }
  );
}

function excluirEntrada(id, callback) {
  db.run("DELETE FROM entradas_materiais WHERE id = ?", [id], function (err) {
    callback(err, { changes: this.changes });
  });
}

module.exports = {
  listarEntradas,
  listarEntradasPorEmpresa,
  inserirEntrada,
  atualizarEntrada,
  excluirEntrada,
};
