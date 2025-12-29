const db = require("../db/database");

function listarEmpresas(callback) {
  db.all("SELECT * FROM empresas", [], callback);
}

function inserirEmpresa(empresa, callback) {
  const {
    razaoSocial,
    nomeFantasia,
    cnpj,
    inscricaoEstadual,
    inscricaoMunicipal,
    telefone,
    email,
    endereco,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
    cnaePrincipal,
    situacao,
    certificadoPath,
    certificadoSenha,
    logoPath,
  } = empresa;

  if (!razaoSocial || !cnpj) {
    return callback(new Error("Razão Social e CNPJ são obrigatórios"));
  }

  db.get("SELECT id FROM empresas WHERE cnpj = ?", [cnpj], (err, row) => {
    if (err) return callback(err);
    if (row) return callback(new Error("CNPJ já cadastrado"));

    db.run(
      `INSERT INTO empresas 
        (razaoSocial, nomeFantasia, cnpj, inscricaoEstadual, inscricaoMunicipal, telefone, email, endereco, numero, complemento, bairro, cidade, estado, cep, cnaePrincipal, situacao, certificadoPath, certificadoSenha, logoPath) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        razaoSocial,
        nomeFantasia,
        cnpj,
        inscricaoEstadual,
        inscricaoMunicipal,
        telefone,
        email,
        endereco,
        numero,
        complemento,
        bairro,
        cidade,
        estado,
        cep,
        cnaePrincipal,
        situacao,
        certificadoPath,
        certificadoSenha,
        logoPath,
      ],
      function (err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID });
      }
    );
  });
}

function ativarEmpresa(id, callback) {
  db.run("UPDATE empresas SET ativo = 0", [], function (err) {
    if (err) return callback(err);

    db.run("UPDATE empresas SET ativo = 1 WHERE id = ?", [id], function (err) {
      if (err) return callback(err);
      callback(null, { changes: this.changes });
    });
  });
}

function buscarEmpresaPorId(id, callback) {
  db.get("SELECT * FROM empresas WHERE id = ?", [id], (err, row) => {
    if (err) return callback(err);
    callback(null, row);
  });
}

function atualizarEmpresa(empresa, callback) {
  const {
    id,
    razaoSocial,
    nomeFantasia,
    cnpj,
    inscricaoEstadual,
    inscricaoMunicipal,
    telefone,
    email,
    endereco,
    numero,
    complemento,
    bairro,
    cidade,
    estado,
    cep,
    cnaePrincipal,
    situacao,
    certificadoPath,
    certificadoSenha,
    logoPath,
  } = empresa;

  if (!id) {
    return callback(new Error("ID da empresa é obrigatório para atualização"));
  }

  const sql = `
    UPDATE empresas SET
      razaoSocial = ?, nomeFantasia = ?, cnpj = ?, inscricaoEstadual = ?, inscricaoMunicipal = ?, 
      telefone = ?, email = ?, endereco = ?, numero = ?, complemento = ?, bairro = ?, cidade = ?, 
      estado = ?, cep = ?, cnaePrincipal = ?, situacao = ?, certificadoPath = ?, certificadoSenha = ?, logoPath = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [
      razaoSocial,
      nomeFantasia,
      cnpj,
      inscricaoEstadual,
      inscricaoMunicipal,
      telefone,
      email,
      endereco,
      numero,
      complemento,
      bairro,
      cidade,
      estado,
      cep,
      cnaePrincipal,
      situacao,
      certificadoPath,
      certificadoSenha,
      logoPath,
      id,
    ],
    function (err) {
      if (err) return callback(err);
      callback(null, { changes: this.changes });
    }
  );
}

module.exports = {
  listarEmpresas,
  inserirEmpresa,
  ativarEmpresa,
  buscarEmpresaPorId,
  atualizarEmpresa,
};
