const db = require("../db/database");

function criarTabelas() {
  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS empresas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      razaoSocial TEXT,
      nomeFantasia TEXT,
      cnpj TEXT UNIQUE,
      inscricaoEstadual TEXT,
      inscricaoMunicipal TEXT,
      telefone TEXT,
      email TEXT,
      endereco TEXT,
      numero TEXT,
      complemento TEXT,
      bairro TEXT,
      cidade TEXT,
      estado TEXT,
      cep TEXT,
      cnaePrincipal TEXT,
      situacao TEXT,
      certificadoPath TEXT,
      certificadoSenha TEXT,
      logoPath TEXT,
      ativo BOOLEAN DEFAULT 0
    )
  `
  ).run();
  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS natureza_operacao (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cfop TEXT,
    cfop_sufixo TEXT,
    descricao TEXT,
    tipo_operacao TEXT,
    finalidade TEXT,
    indicador_presenca TEXT,
    csosn TEXT,
    cst TEXT,
    origem TEXT,
    modalidade_icms TEXT,
    aliquota_icms REAL,
    cst_pis TEXT,
    cst_cofins TEXT,
    cst_ipi TEXT,
    aliquota_ipi REAL,
    aliquota_st REAL,
    aliquota_csosn REAL,
    aliquota_iss REAL,
    cst_iss TEXT
  )
`
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS grupos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL
    )
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS subgrupos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      grupo_id INTEGER,
      FOREIGN KEY(grupo_id) REFERENCES grupos(id)
    )
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS marcas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL
    )
  `
  ).run();

  db.prepare(
    `
   CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT,
      nome TEXT,
      nomeFantasia TEXT,
      documento TEXT NOT NULL UNIQUE,
      inscricaoEstadual TEXT,
      inscricaoMunicipal TEXT,  
      indicadorIE TEXT,
      simplesNacional INTEGER,
      cnae TEXT,
      cnaeDescricao TEXT,
      telefone TEXT,
      email TEXT,
      contato TEXT,
      observacoes TEXT,
      situacao TEXT,
      tipos TEXT
      status TEXT    
    )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS enderecos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER,
    rua TEXT,
    numero TEXT,
    bairro TEXT,
    cidade TEXT,
    cidadeId INTEGER,
    estado TEXT,
    cep TEXT,
    complemento TEXT,
    FOREIGN KEY(cliente_id) REFERENCES clientes(id)
  )
  `
  ).run();
  db.prepare(
    `
 CREATE TABLE IF NOT EXISTS cidades (
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    nome TEXT NOT NULL,                   
    ibge TEXT NOT NULL,                  
    siafi TEXT,                          
    estado_nome TEXT NOT NULL,           
    estado_sigla TEXT NOT NULL,         
    estado_ibge TEXT NOT NULL,  
    cep TEXT,       
    UNIQUE(ibge)                          
);
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS cidades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      estado TEXT NOT NULL,
      codigoIBGE TEXT NOT NULL,
      cep TEXT
    )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    sobrenome TEXT,
    email TEXT UNIQUE NOT NULL,
    telefone TEXT,
    documento TEXT,  
    dataNascimento TEXT,
    senhaHash TEXT NOT NULL,
    perfil TEXT NOT NULL,  
    ultimoLogin DATETIME,
    ativo INTEGER DEFAULT 1,

    -- Áreas de autorização
    acessoCadastro INTEGER DEFAULT 0,
    acessoFiscal INTEGER DEFAULT 0,
    acessoRelatorios INTEGER DEFAULT 0,
    acessoEmpresa INTEGER DEFAULT 0,
    acessoConfiguracao INTEGER DEFAULT 0,
    acessoDeposito INTEGER DEFAULT 0,
    acessoUsuarios INTEGER DEFAULT 0 
  )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    nomeFantasia TEXT,
    codigo TEXT UNIQUE,   
    gtin TEXT UNIQUE, 
    categoria TEXT,
    marca INTEGER, 
    modelo TEXT,
    preco REAL,
    precoCompra REAL,
    estoque INTEGER,
    unidade TEXT,
    estoqueMinimo INTEGER,
    estoqueMaximo INTEGER,
    ncm TEXT,
    cest TEXT,
    cfop TEXT,
    origem INTEGER,
    indicadorIE TEXT,
    simplesNacional INTEGER,
    aliquotaICMS TEXT,
    aliquotaIPI TEXT,
    aliquotaPIS TEXT,
    aliquotaCOFINS TEXT,
    peso REAL,
    altura REAL,
    largura REAL,
    profundidade REAL,
    localizacaoEstoque TEXT,
    descricao TEXT,
    imagem TEXT,
    ativo INTEGER,
    fornecedor TEXT,
    dataCadastro TEXT,
    grupo INTEGER, 
    subgrupo INTEGER
  )
`
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS transportadoras (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      cnpj TEXT NOT NULL,
      telefone TEXT,
      email TEXT,
      inscricaoEstadual TEXT,
      rua TEXT,
      numero TEXT,
      bairro TEXT,
      cidadeId INTEGER,
      FOREIGN KEY (cidadeId) REFERENCES cidades(id)
    )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS prazos_pagamento (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    descricao TEXT NOT NULL,
    dias_primeira_parcela INTEGER NOT NULL,
    quantidade_parcelas INTEGER NOT NULL,
    dias_proximas_parcelas INTEGER NOT NULL,
    juros REAL DEFAULT 0,
    multa REAL DEFAULT 0,
    desconto REAL DEFAULT 0,
    observacao TEXT
  )
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS documentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      empresa_id INTEGER NOT NULL,
      tipoDocumento TEXT NOT NULL,
      serie TEXT NOT NULL,
      numeracao INTEGER NOT NULL,
      dataCriacao DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (empresa_id) REFERENCES empresas(id),
      UNIQUE (empresa_id, tipoDocumento, serie, numeracao)
    )
  `
  ).run();

  db.run(`
    CREATE TABLE IF NOT EXISTS depositos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      empresa_id INTEGER NOT NULL,
      nome TEXT NOT NULL,
      endereco TEXT NOT NULL,
      responsavel TEXT NOT NULL,
      ativo INTEGER DEFAULT 1,
      FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
    )
  `);

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS usuarios_empresas (
      usuario_id INTEGER NOT NULL,
      empresa_id INTEGER NOT NULL,
      PRIMARY KEY (usuario_id, empresa_id),
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
      FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
    )
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS entradas_materiais (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      empresa_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      deposito_id INTEGER NOT NULL,
      quantidade REAL NOT NULL,
      fornecedor_id INTEGER,
      fornecedor TEXT,
      nome TEXT,
      dataEntrada TEXT NOT NULL,
      status TEXT DEFAULT 'Pendente',
      FOREIGN KEY (empresa_id) REFERENCES empresas(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id),
      FOREIGN KEY (deposito_id) REFERENCES depositos(id),
      FOREIGN KEY (fornecedor_id) REFERENCES clientes(id)
    )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS saidas_materiais (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    empresa_id INTEGER NOT NULL,
    produto_id INTEGER NOT NULL,
    deposito_id INTEGER NOT NULL,
    quantidade REAL NOT NULL,
    fornecedor_id INTEGER,
    fornecedor TEXT,
    nome TEXT,
    dataSaida TEXT NOT NULL,
    status TEXT DEFAULT 'Registrada',
    FOREIGN KEY (empresa_id) REFERENCES empresas(id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id),
    FOREIGN KEY (deposito_id) REFERENCES depositos(id),
    FOREIGN KEY (fornecedor_id) REFERENCES clientes(id)
  )
  `
  ).run();

  db.prepare(
    `
    CREATE TABLE IF NOT EXISTS estoque (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      deposito_id INTEGER NOT NULL,
      produto_id INTEGER NOT NULL,
      quantidade REAL NOT NULL DEFAULT 0,
      FOREIGN KEY (deposito_id) REFERENCES depositos(id),
      FOREIGN KEY (produto_id) REFERENCES produtos(id),
      UNIQUE (deposito_id, produto_id)  
    )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS notas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    empresa_id INTEGER NOT NULL,
    cliente_id INTEGER NOT NULL,
    transportadora_id INTEGER,
    cfop_id INTEGER NOT NULL,
    descricao TEXT NOT NULL,
    FOREIGN KEY (empresa_id) REFERENCES empresas(id),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (transportadora_id) REFERENCES transportadoras(id),
    FOREIGN KEY (cfop_id) REFERENCES cfops(id)
  )
  `
  ).run();

  db.prepare(
    `
  CREATE TABLE IF NOT EXISTS nota_produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nota_id INTEGER NOT NULL,
    descricao TEXT NOT NULL,
    quantidade REAL NOT NULL,
    valor_unitario REAL NOT NULL,
    FOREIGN KEY (nota_id) REFERENCES notas(id)
  )
  `
  ).run();

  db.prepare(
    `
  CREATE TRIGGER IF NOT EXISTS unica_empresa_ativa_insert
  BEFORE INSERT ON empresas
  FOR EACH ROW
  WHEN NEW.ativo = 1 AND EXISTS (SELECT 1 FROM empresas WHERE ativo = 1)
  BEGIN
    SELECT RAISE(ABORT, 'Já existe uma empresa ativa');
  END
`
  ).run();

  db.prepare(
    `
  CREATE TRIGGER IF NOT EXISTS unica_empresa_ativa_update
  BEFORE UPDATE ON empresas
  FOR EACH ROW
  WHEN NEW.ativo = 1 AND EXISTS (
    SELECT 1 FROM empresas WHERE ativo = 1 AND id != NEW.id
  )
  BEGIN
    SELECT RAISE(ABORT, 'Já existe uma empresa ativa');
  END
`
  ).run();
}

module.exports = { criarTabelas };
