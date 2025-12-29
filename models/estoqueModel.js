const db = require("../db/database");

function listarEstoques(callback) {
  const sql = `
    SELECT e.id,
           e.quantidade,
           e.deposito_id,
           d.nome AS deposito_nome,
           em.id AS empresa_id,
           em.razaoSocial AS empresa_nome,
           p.*,
           g.nome AS grupo_nome,
           s.nome AS subgrupo_nome,
           m.nome AS marca_nome
    FROM estoque e
    LEFT JOIN produtos p ON e.produto_id = p.id
    LEFT JOIN grupos g ON p.grupo = g.id
    LEFT JOIN subgrupos s ON p.subgrupo = s.id
    LEFT JOIN marcas m ON p.marca = m.id
    LEFT JOIN depositos d ON e.deposito_id = d.id
    LEFT JOIN empresas em ON d.empresa_id = em.id
  `;
  db.all(sql, [], callback);
}

module.exports = { listarEstoques };
