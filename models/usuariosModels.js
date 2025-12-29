const db = require("../db/database");
const bcrypt = require("bcrypt");
const saltRounds = 10;

function listarUsuarios(callback) {
  const sql = `
    SELECT u.*, 
           GROUP_CONCAT(e.id) AS empresas_ids,
           GROUP_CONCAT(e.nomeFantasia) AS empresas_nomes
    FROM usuarios u
    LEFT JOIN usuarios_empresas ue ON u.id = ue.usuario_id
    LEFT JOIN empresas e ON ue.empresa_id = e.id
    GROUP BY u.id
  `;

  db.all(sql, [], (err, rows) => {
    if (err) return callback(err);

    const usuarios = rows.map((row) => {
      return {
        ...row,
        empresas: row.empresas_ids
          ? row.empresas_ids.split(",").map((id) => parseInt(id, 10))
          : [],
        empresasDetalhes: row.empresas_nomes
          ? row.empresas_nomes.split(",")
          : [],
      };
    });

    callback(null, usuarios);
  });
}

function buscarUsuarioPorId(id, callback) {
  const parsedId = parseInt(id, 10);

  const sql = `
    SELECT u.*, 
           GROUP_CONCAT(e.id) AS empresas_ids,
           GROUP_CONCAT(e.nomeFantasia) AS empresas_nomes
    FROM usuarios u
    LEFT JOIN usuarios_empresas ue ON u.id = ue.usuario_id
    LEFT JOIN empresas e ON ue.empresa_id = e.id
    WHERE u.id = ?
    GROUP BY u.id
  `;

  db.get(sql, [parsedId], (err, row) => {
    if (err) return callback(err);

    if (row) {
      row.empresas = row.empresas_ids
        ? row.empresas_ids.split(",").map((id) => parseInt(id, 10))
        : [];
      row.empresasDetalhes = row.empresas_nomes
        ? row.empresas_nomes.split(",")
        : [];
    }

    callback(null, row);
  });
}
function inserirUsuario(usuario, callback) {
  if (
    !usuario.nome ||
    !usuario.email ||
    !usuario.senhaHash ||
    !usuario.perfil
  ) {
    return callback(new Error("Campos obrigatórios faltando"));
  }

  const senhaHash = bcrypt.hashSync(usuario.senhaHash, saltRounds);

  db.run(
    `INSERT INTO usuarios (
    nome, sobrenome, email, telefone, documento, dataNascimento, senhaHash, perfil, ativo,
    acessoCadastro, acessoFiscal, acessoRelatorios, acessoEmpresa, acessoConfiguracao, acessoDeposito, acessoUsuarios
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      usuario.nome,
      usuario.sobrenome || "",
      usuario.email,
      usuario.telefone || "",
      usuario.documento || "",
      usuario.dataNascimento || "",
      senhaHash,
      usuario.perfil,
      usuario.ativo ? 1 : 0,
      usuario.acessoCadastro ? 1 : 0,
      usuario.acessoFiscal ? 1 : 0,
      usuario.acessoRelatorios ? 1 : 0,
      usuario.acessoEmpresa ? 1 : 0,
      usuario.acessoConfiguracao ? 1 : 0,
      usuario.acessoDeposito ? 1 : 0,
      usuario.acessoUsuarios ? 1 : 0,
    ],

    function (err) {
      if (err) {
        console.error("Erro ao inserir usuário:", err.message);
        return callback(err);
      }

      const usuarioId = this.lastID;

      if (usuario.empresas && usuario.empresas.length > 0) {
        usuario.empresas.forEach((empresaId) => {
          db.run(
            `INSERT INTO usuarios_empresas (usuario_id, empresa_id) VALUES (?, ?)`,
            [usuarioId, empresaId],
            (errRel) => {
              if (errRel) {
                console.error("Erro ao vincular empresa:", errRel.message);
              }
            }
          );
        });
      }

      callback(null, { id: usuarioId, ...usuario });
    }
  );
}

function atualizarUsuario(id, usuario, callback) {
  db.run(
    `UPDATE usuarios SET
    nome = ?, sobrenome = ?, email = ?, telefone = ?, documento = ?, dataNascimento = ?, 
    senhaHash = ?, perfil = ?, ativo = ?, 
    acessoCadastro = ?, acessoFiscal = ?, acessoRelatorios = ?, acessoEmpresa = ?, acessoConfiguracao = ?, acessoDeposito = ?, acessoUsuarios = ?
   WHERE id = ?`,
    [
      usuario.nome,
      usuario.sobrenome,
      usuario.email,
      usuario.telefone,
      usuario.documento,
      usuario.dataNascimento,
      usuario.senhaHash,
      usuario.perfil,
      usuario.ativo ? 1 : 0,
      usuario.acessoCadastro ? 1 : 0,
      usuario.acessoFiscal ? 1 : 0,
      usuario.acessoRelatorios ? 1 : 0,
      usuario.acessoEmpresa ? 1 : 0,
      usuario.acessoConfiguracao ? 1 : 0,
      usuario.acessoDeposito ? 1 : 0,
      usuario.acessoUsuarios ? 1 : 0,
      id,
    ],
    function (err) {
      if (err) return callback(err);

      db.run(
        `DELETE FROM usuarios_empresas WHERE usuario_id = ?`,
        [id],
        (errDel) => {
          if (errDel) console.error("Erro ao limpar vínculos:", errDel.message);

          if (usuario.empresas && usuario.empresas.length > 0) {
            usuario.empresas.forEach((empresaId) => {
              db.run(
                `INSERT INTO usuarios_empresas (usuario_id, empresa_id) VALUES (?, ?)`,
                [id, empresaId],
                (errRel) => {
                  if (errRel)
                    console.error("Erro ao vincular empresa:", errRel.message);
                }
              );
            });
          }
        }
      );

      callback(null);
    }
  );
}

function excluirUsuario(id, callback) {
  db.run("DELETE FROM usuarios WHERE id = ?", [id], function (err) {
    if (err) return callback(err);
    callback(null);
  });
}

module.exports = {
  listarUsuarios,
  buscarUsuarioPorId,
  inserirUsuario,
  atualizarUsuario,
  excluirUsuario,
};
