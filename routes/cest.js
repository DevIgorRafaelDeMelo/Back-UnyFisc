const express = require("express");
const router = express.Router();
const db = require("../db/openfiscal");

router.get("/:ncm", (req, res) => {
  const ncm = req.params.ncm.replace(/\./g, "");
  const query = `
    SELECT * FROM cest_data
    WHERE ? LIKE (ncm || '%')
    AND LENGTH(ncm) = (
      SELECT MAX(LENGTH(ncm))
      FROM cest_data
      WHERE ? LIKE (ncm || '%')
    )
  `;
  const result = db.prepare(query).all(ncm, ncm);
  res.json(result);
});

module.exports = router;
