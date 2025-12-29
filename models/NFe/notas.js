const db = require("../../db/database");
const { buscarClientePorId } = require("../clientesModel");
const { buscarCFOPPorId } = require("../naturezaOperacaoModel");
const { buscarEmpresaPorId } = require("../empresa");
const { buscarProdutoPorId } = require("../produtosModel");

function buscarClientePorIdAsync(id) {
  return new Promise((resolve, reject) => {
    buscarClientePorId(id, (err, cliente) => {
      if (err) return reject(err);
      resolve(cliente);
    });
  });
}

function buscarCFOPPorIdAsync(id) {
  return new Promise((resolve, reject) => {
    buscarCFOPPorId(id, (err, cfop) => {
      if (err) return reject(err);
      resolve(cfop);
    });
  });
}

function buscarEmpresaPorIdAsync(id) {
  return new Promise((resolve, reject) => {
    buscarEmpresaPorId(id, (err, empresa) => {
      if (err) return reject(err);
      resolve(empresa);
    });
  });
}

function buscarProdutoPorIdAsync(id) {
  return new Promise((resolve, reject) => {
    buscarProdutoPorId(id, (err, produto) => {
      if (err) return reject(err);
      resolve(produto);
    });
  });
}

async function inserirNota(nota, callback) {
  const {
    empresaId,
    documentoFiscal,
    dataHora,
    tpEmis,
    clienteId,
    transportadoraId,
    cfopId,
    produtos,
    observacoes,
    enderecoSelecionado,
    transportadora,
  } = nota;
  if (!empresaId || !clienteId || !cfopId || !produtos) {
    return callback(
      new Error("Empresa, Cliente, CFOP, Produtos são obrigatórios")
    );
  }

  try {
    const empresa = await buscarEmpresaPorIdAsync(empresaId);
    if (!empresa) return callback(new Error("Empresa não encontrada"));

    const cliente = await buscarClientePorIdAsync(clienteId);
    if (!cliente) return callback(new Error("Cliente não encontrado"));

    const transporte = await buscarClientePorIdAsync(transportadoraId);

    const cfop = await buscarCFOPPorIdAsync(cfopId);
    if (!cfop) return callback(new Error("CFOP não encontrado"));

    const arreyProdutos = [];
    for (const p of produtos) {
      const cadastro = await buscarProdutoPorIdAsync(p.produtoId);
      if (!cadastro) {
        continue;
      }
      const valorComDesconto = p.valorUnitario - p.valorUnitario * p.desconto;
      arreyProdutos.push({
        ...cadastro,
        quantidade: p.quantidade,
        cfop: p.cfop || cadastro.cfop,
        desconto: p.desconto,
        valorUnitario: valorComDesconto,
      });
    }

    const {
      tipoTransporte,
      placa,
      ufPlaca,
      volumes,
      especie,
      marca,
      numeracao,
      pesoBruto,
      pesoLiquido,
      pesoTotal,
    } = transportadora || {};

    console.group("Dados da Nota Fiscal");
    console.log("Empresa:", empresa, documentoFiscal);
    console.log("Data:", dataHora, tpEmis);
    console.log("Cliente:", cliente);
    console.log("CFOP:", cfop);
    console.log("Produtos:", arreyProdutos);
    console.log("Observações:", observacoes);
    console.log("Endereço Selecionado:", enderecoSelecionado);
    console.log("Transportadora:", transportadora);
    console.groupEnd();

    callback(null, {
      sucesso: true,
      mensagem: "Nota inserida com sucesso",
      empresa,
      dataHora,
      tpEmis,
      cliente,
      transporte,
      cfop,
      produtos: arreyProdutos,
      observacoes,
      enderecoSelecionado,
      transporteDados: {
        tipoTransporte,
        placa,
        ufPlaca,
        volumes,
        especie,
        marca,
        numeracao,
        pesoBruto,
        pesoLiquido,
        pesoTotal,
      },
    });
  } catch (err) {
    callback(err);
  }
}

module.exports = { inserirNota };
