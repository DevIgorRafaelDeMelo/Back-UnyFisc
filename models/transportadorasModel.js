const db = require("../db/database");

// Listar todos os clientes que são transportadoras
function listarTransportadoras(callback) {
  const query = `
    SELECT cl.*, c.nome AS cidadeNome, c.estado AS cidadeEstado
    FROM clientes cl
    LEFT JOIN cidades c ON cl.cidadeId = c.id
    WHERE cl.tipos LIKE '%transportadora%'
  `;
  db.all(query, [], callback);
}

module.exports = {
  listarTransportadoras,
};
