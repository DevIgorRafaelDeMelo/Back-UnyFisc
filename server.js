const express = require("express");
const cors = require("cors");
const db = require("./db/database");
const { criarTabelas } = require("./models//init");

const app = express();
app.use(cors());
app.use(express.json());

// Cria todas as tabelas logo na inicialização
db.serialize(() => {
  criarTabelas();

  // Verifica se a tabela 'empresas' existe
  db.all(
    "SELECT name FROM sqlite_master WHERE type='table'",
    [],
    (err, rows) => {
      if (err) {
        console.error("Erro ao listar tabelas:", err.message);
        process.exit(1);
      }

      const nomes = rows.map((r) => r.name);

      if (!nomes.includes("empresas")) {
        console.error("Tabela 'empresas' não foi criada. Abortando servidor.");
        process.exit(1);
      }

      const clientesRoutes = require("./routes/clientes");
      app.use("/clientes", clientesRoutes);

      const produtosRoutes = require("./routes/produtos");
      app.use("/produtos", produtosRoutes);

      const cidadesRoutes = require("./routes/cidades");
      app.use("/cidades", cidadesRoutes);

      const transportadorasRoutes = require("./routes/transportadoras");
      app.use("/transportadoras", transportadorasRoutes);

      const prazoPagamentoRoutes = require("./routes/formaPagamento");
      app.use("/prazos-pagamento", prazoPagamentoRoutes);

      const naturezaOperacaoRoutes = require("./routes/naturezaOperacao");
      app.use("/natureza-operacao", naturezaOperacaoRoutes);

      const entradasRoutes = require("./routes/entradas");
      app.use("/entradas", entradasRoutes);

      const cestRoutes = require("./routes/cest");
      app.use("/cest", cestRoutes);

      const ncmRoutes = require("./routes/ncm");
      app.use("/ncm", ncmRoutes);

      const empresasRoutes = require("./routes/empresa");
      app.use("/empresas", empresasRoutes);

      const notasRoutes = require("./routes/Fiscal/notas");
      app.use("/notas", notasRoutes);

      const documentosRoutes = require("./routes/documentos");
      app.use("/documentos", documentosRoutes);

      const usuariosRoutes = require("./routes/usuarios");
      app.use("/usuarios", usuariosRoutes);

      const gruposRoutes = require("./routes/grupos");
      app.use("/grupos", gruposRoutes);

      const subgruposRoutes = require("./routes/subgrupos");
      app.use("/subgrupos", subgruposRoutes);

      const marcasRoutes = require("./routes/marcas");
      app.use("/marcas", marcasRoutes);

      const depositosRoutes = require("./routes/deposito");
      app.use("/depositos", depositosRoutes);

      const estoquesRoutes = require("./routes/estoque");
      app.use("/estoques", estoquesRoutes);

      const saidasRouter = require("./routes/Deposito/saidasRoutes");
      app.use("/saidas", saidasRouter);

      const authRoutes = require("./routes/Login/auth");
      app.use("/auth", authRoutes);

      app.listen(3001, () => {
        console.log("Servidor rodando em http://localhost:3001");
      });
    }
  );
});
