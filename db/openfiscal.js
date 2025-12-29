const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "../openfiscal.db");
const openfiscalDB = new Database(dbPath);

module.exports = openfiscalDB;
