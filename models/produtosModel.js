const db = require("../db/database");

function listarProdutos(callback) {
  db.all("SELECT * FROM produtos", [], callback);
}

function buscarProdutoPorId(id, callback) {
  const parsedId = parseInt(id, 10);
  db.get("SELECT * FROM produtos WHERE id = ?", [parsedId], (err, row) => {
    callback(err, row);
  });
}

function gerarCodigoBarrasAleatorio() {
  return String(Math.floor(1000000000 + Math.random() * 900000000));
}

function inserirProduto(produto, callback) {
  if (!produto.nome || produto.nome.trim() === "") {
    return callback(new Error("O campo Nome é obrigatório"));
  }
  if (!produto.preco || parseFloat(produto.preco) <= 0) {
    return callback(
      new Error(
        "O campo Preço Unitário é obrigatório e deve ser maior que zero"
      )
    );
  }
  if (!produto.ncm || produto.ncm.trim() === "") {
    return callback(new Error("O campo NCM é obrigatório"));
  }
  if (!produto.unidade || produto.unidade.trim() === "") {
    return callback(new Error("O campo Unidade de Medida é obrigatório"));
  }

  if (!produto.codigo) {
    db.get(
      `SELECT COUNT(*) as total FROM produtos WHERE fornecedor = ?`,
      [produto.fornecedor || ""],
      (err, row) => {
        if (err) return callback(err);

        const total = row ? row.total : 0;
        const novoCodigo = String(total + 1).padStart(3, "0");

        produto.codigo = novoCodigo;
        produto.gtin = produto.gtin || gerarCodigoBarrasAleatorio();

        executarInsert(produto, callback);
      }
    );
  } else {
    produto.gtin = produto.gtin || gerarCodigoBarrasAleatorio();
    executarInsert(produto, callback);
  }
}

function executarInsert(produto, callback) {
  db.run(
    `INSERT INTO produtos (
      nome, nomeFantasia, codigo, gtin, categoria, marca, modelo,
      preco, precoCompra, estoque, unidade, estoqueMinimo, estoqueMaximo,
      ncm, cest, cfop, origem, indicadorIE, simplesNacional,
      aliquotaICMS, aliquotaIPI, aliquotaPIS, aliquotaCOFINS,
      peso, altura, largura, profundidade, localizacaoEstoque,
      descricao, imagem, ativo, fornecedor, dataCadastro,
      grupo, subgrupo
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      produto.nome,
      produto.nomeFantasia || "",
      produto.codigo,
      produto.gtin,
      produto.categoria || "",
      produto.marca || "",
      produto.modelo || "",
      parseFloat(produto.preco),
      parseFloat(produto.precoCompra) || 0,
      parseInt(produto.estoque) || 0,
      produto.unidade,
      parseInt(produto.estoqueMinimo) || 0,
      parseInt(produto.estoqueMaximo) || 0,
      produto.ncm,
      produto.cest || "",
      produto.cfop || "",
      parseInt(produto.origem) || 0,
      produto.indicadorIE || "",
      produto.simplesNacional ? 1 : 0,
      produto.aliquotaICMS || "",
      produto.aliquotaIPI || "",
      produto.aliquotaPIS || "",
      produto.aliquotaCOFINS || "",
      parseFloat(produto.peso) || 0,
      parseFloat(produto.altura) || 0,
      parseFloat(produto.largura) || 0,
      parseFloat(produto.profundidade) || 0,
      produto.localizacaoEstoque || "",
      produto.descricao || "",
      produto.imagem || "",
      produto.ativo ? 1 : 0,
      produto.fornecedor || "",
      produto.dataCadastro || new Date().toISOString(),
      produto.grupo || null,
      produto.subgrupo || null,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null, { id: this.lastID });
    }
  );
}

function atualizarProduto(id, produto, callback) {
  db.run(
    `UPDATE produtos SET
      nome = ?, nomeFantasia = ?, codigo = ?, gtin = ?, categoria = ?, marca = ?, modelo = ?,
      preco = ?, precoCompra = ?, estoque = ?, unidade = ?, estoqueMinimo = ?, estoqueMaximo = ?,
      ncm = ?, cest = ?, cfop = ?, origem = ?, indicadorIE = ?, simplesNacional = ?,
      aliquotaICMS = ?, aliquotaIPI = ?, aliquotaPIS = ?, aliquotaCOFINS = ?,
      peso = ?, altura = ?, largura = ?, profundidade = ?, localizacaoEstoque = ?,
      descricao = ?, imagem = ?, ativo = ?, fornecedor = ?, dataCadastro = ?,
      grupo = ?, subgrupo = ?
     WHERE id = ?`,
    [
      produto.nome || "",
      produto.nomeFantasia || "",
      produto.codigo || "",
      produto.gtin || "",
      produto.categoria || "",
      produto.marca || "",
      produto.modelo || "",
      parseFloat(produto.preco) || 0,
      parseFloat(produto.precoCompra) || 0,
      parseInt(produto.estoque) || 0,
      produto.unidade || "",
      parseInt(produto.estoqueMinimo) || 0,
      parseInt(produto.estoqueMaximo) || 0,
      produto.ncm || "",
      produto.cest || "",
      produto.cfop || "",
      parseInt(produto.origem) || 0,
      produto.indicadorIE || "",
      produto.simplesNacional ? 1 : 0,
      produto.aliquotaICMS || "",
      produto.aliquotaIPI || "",
      produto.aliquotaPIS || "",
      produto.aliquotaCOFINS || "",
      parseFloat(produto.peso) || 0,
      parseFloat(produto.altura) || 0,
      parseFloat(produto.largura) || 0,
      parseFloat(produto.profundidade) || 0,
      produto.localizacaoEstoque || "",
      produto.descricao || "",
      produto.imagem || "",
      produto.ativo ? 1 : 0,
      produto.fornecedor || "",
      produto.dataCadastro || new Date().toISOString(),
      produto.grupo || null,
      produto.subgrupo || null,
      id,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null);
    }
  );
}

function excluirProduto(id, callback) {
  db.run("DELETE FROM produtos WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  inserirProduto,
  atualizarProduto,
  excluirProduto,
};
