const db = require("../db/database");

function listarClientes(callback) {
  const sql = `
    SELECT c.id, c.nome, c.tipo, c.documento, c.inscricaoEstadual, c.simplesNacional,
           c.status, c.telefone, c.email, c.tipos,
           e.id as enderecoId, e.rua, e.numero, e.bairro, e.cidade, e.estado
    FROM clientes c
    LEFT JOIN enderecos e ON c.id = e.cliente_id
  `;

  db.all(sql, [], (err, rows) => {
    if (err) return callback(err);

    const clientes = {};
    rows.forEach((row) => {
      if (!clientes[row.id]) {
        clientes[row.id] = {
          id: row.id,
          nome: row.nome,
          tipo: row.tipo,
          documento: row.documento,
          inscricaoEstadual: row.inscricaoEstadual,
          simplesNacional: row.simplesNacional,
          status: row.status,
          telefone: row.telefone,
          email: row.email,
          tipos: JSON.parse(row.tipos || "[]"),
          enderecos: [],
        };
      }
      if (row.enderecoId) {
        clientes[row.id].enderecos.push({
          id: row.enderecoId,
          rua: row.rua,
          numero: row.numero,
          bairro: row.bairro,
          cidade: row.cidade,
          estado: row.estado,
        });
      }
    });

    callback(null, Object.values(clientes));
  });
}

function inserirCliente(cliente, callback) {
  inserirCidade(cliente.cidade, cliente.estado, () => {
    if (!cliente.nome || cliente.nome.trim() === "") {
      return callback(new Error("O campo Nome/Razão Social é obrigatório."));
    }

    if (!cliente.documento || cliente.documento.trim() === "") {
      return callback(new Error("O campo Documento (CPF/CNPJ) é obrigatório."));
    }

    if (cliente.tipo === "cnpj" && !cliente.nomeFantasia) {
      return callback(
        new Error("Para CNPJ é obrigatório informar o Nome Fantasia.")
      );
    }

    db.run(
      `INSERT INTO clientes (
      tipo, nome, nomeFantasia, documento, inscricaoEstadual, inscricaoMunicipal,
      indicadorIE, simplesNacional, cnae, cnaeDescricao, telefone, email, contato,
      observacoes, situacao, status, tipos
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Ativo', ?)`,
      [
        cliente.tipo || "",
        cliente.nome || "",
        cliente.nomeFantasia || "",
        cliente.documento || "",
        cliente.inscricaoEstadual || "",
        cliente.inscricaoMunicipal || "",
        cliente.indicadorIE || "",
        cliente.simplesNacional ? 1 : 0,
        cliente.cnae || "",
        cliente.cnaeDescricao || "",
        cliente.telefone || "",
        cliente.email || "",
        cliente.contato || "",
        cliente.observacoes || "",
        cliente.situacao || "",
        JSON.stringify(cliente.tipos || []),
      ],
      function (err) {
        if (err) {
          if (err.code === "SQLITE_CONSTRAINT") {
            return callback(
              new Error("Já existe um cliente com este documento.")
            );
          }
          return callback(err);
        }

        const clienteId = this.lastID;

        if (cliente.enderecos && cliente.enderecos.length > 0) {
          const stmtEnd = db.prepare(`
          INSERT INTO enderecos (
            cliente_id, rua, numero, bairro, cidade, cidadeId,
            estado, cep, complemento
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

          cliente.enderecos.forEach((e) => {
            stmtEnd.run(
              clienteId,
              String(e.rua || ""),
              String(e.numero || ""),
              String(e.bairro || ""),
              String(e.cidade || ""),
              e.cidadeId || null,
              String(e.estado || ""),
              String(e.cep || ""),
              String(e.complemento || "")
            );
          });

          stmtEnd.finalize();
        }

        callback(null, { id: clienteId });
      }
    );
  });
}

function buscarClientePorId(id, callback) {
  const sql = `
    SELECT 
      c.id, c.nome, c.tipo, c.documento, c.inscricaoEstadual, c.inscricaoMunicipal,
      c.simplesNacional, c.nomeFantasia, c.indicadorIE, c.cnae, c.cnaeDescricao,
      c.telefone, c.email, c.status, c.contato, c.observacoes, c.situacao, c.tipos,
      e.id AS enderecoId, e.rua, e.numero, e.bairro, e.cidade, e.estado, e.cidadeId,
      e.cep, e.complemento
    FROM clientes c
    LEFT JOIN enderecos e ON c.id = e.cliente_id
    WHERE c.id = ?
  `;

  db.all(sql, [id], (err, rows) => {
    if (err) return callback(err);

    if (rows.length === 0) {
      return callback(null, null);
    }

    const cliente = {
      id: rows[0].id,
      nome: rows[0].nome,
      tipo: rows[0].tipo,
      documento: rows[0].documento,
      inscricaoEstadual: rows[0].inscricaoEstadual,
      inscricaoMunicipal: rows[0].inscricaoMunicipal,
      simplesNacional: rows[0].simplesNacional,
      nomeFantasia: rows[0].nomeFantasia,
      indicadorIE: rows[0].indicadorIE,
      cnae: rows[0].cnae,
      cnaeDescricao: rows[0].cnaeDescricao,
      telefone: rows[0].telefone,
      email: rows[0].email,
      status: rows[0].status,
      contato: rows[0].contato,
      observacoes: rows[0].observacoes,
      situacao: rows[0].situacao,
      tipos: JSON.parse(rows[0].tipos || "[]"),
      enderecos: [],
    };

    rows.forEach((row) => {
      if (row.enderecoId) {
        cliente.enderecos.push({
          id: row.enderecoId,
          rua: row.rua,
          numero: row.numero,
          bairro: row.bairro,
          cidade: row.cidade,
          estado: row.estado,
          cidadeId: row.cidadeId,
          cep: row.cep,
          complemento: row.complemento,
        });
      }
    });

    callback(null, cliente);
  });
}

function atualizarCliente(id, cliente, callback) {
  if (!cliente.nome || cliente.nome.trim() === "") {
    return callback(new Error("O campo Nome/Razão Social é obrigatório."));
  }
  if (!cliente.documento || cliente.documento.trim() === "") {
    return callback(new Error("O campo Documento (CPF/CNPJ) é obrigatório."));
  }

  const sql = `
    UPDATE clientes
    SET tipo = ?, nome = ?, nomeFantasia = ?, documento = ?, 
        inscricaoEstadual = ?, inscricaoMunicipal = ?, indicadorIE = ?, 
        simplesNacional = ?, cnae = ?, cnaeDescricao = ?, telefone = ?, 
        email = ?, contato = ?, observacoes = ?, situacao = ?, 
        tipos = ?, status = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [
      cliente.tipo || "",
      cliente.nome || "",
      cliente.nomeFantasia || "",
      cliente.documento || "",
      cliente.inscricaoEstadual || "",
      cliente.inscricaoMunicipal || "",
      cliente.indicadorIE || "",
      cliente.simplesNacional ? 1 : 0,
      cliente.cnae || "",
      cliente.cnaeDescricao || "",
      cliente.telefone || "",
      cliente.email || "",
      cliente.contato || "",
      cliente.observacoes || "",
      cliente.situacao || "",
      JSON.stringify(cliente.tipos || []),
      cliente.status || "Ativo",
      id,
    ],
    function (err) {
      if (err) {
        if (err.code === "SQLITE_CONSTRAINT") {
          return callback(
            new Error("Já existe um cliente com este documento.")
          );
        }
        return callback(err);
      }

      db.run(`DELETE FROM enderecos WHERE cliente_id = ?`, [id], (errDel) => {
        if (errDel) return callback(errDel);

        if (cliente.enderecos && cliente.enderecos.length > 0) {
          const stmtEnd = db.prepare(`
            INSERT INTO enderecos (
              cliente_id, rua, numero, bairro, cidade, cidadeId,
              estado, cep, complemento
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);

          cliente.enderecos.forEach((e) => {
            stmtEnd.run(
              id,
              String(e.rua || ""),
              String(e.numero || ""),
              String(e.bairro || ""),
              String(e.cidade || ""),
              e.cidadeId || null,
              String(e.estado || ""),
              String(e.cep || ""),
              String(e.complemento || "")
            );
          });

          stmtEnd.finalize();
        }

        callback(null, { id });
      });
    }
  );
}

function inserirCidade(cidade, estado, callback) {
  if (!cidade || !cidade.nome || !cidade.ibge) {
    console.warn("Dados da cidade não informados ou incompletos.");
    return callback(null, { id: null });
  }

  db.run(
    `INSERT INTO cidades (
      nome, ibge, siafi, estado_nome, estado_sigla, estado_ibge, cep
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      cidade.nome || "",
      cidade.ibge || "",
      cidade.siafi || "",
      estado.nome || "",
      estado.sigla || "",
      estado.ibge || "",
      cidade.cep || "",
    ],
    function (err) {
      if (err) {
        if (err.code === "SQLITE_CONSTRAINT") {
          return callback(null, { id: null });
        }
        return callback(null, { id: null });
      }

      const cidadeId = this.lastID;
      callback(null, { id: cidadeId });
    }
  );
}
module.exports = {
  listarClientes,
  inserirCliente,
  buscarClientePorId,
  atualizarCliente,
};
