const poData = require("../data/po_grn.json");

module.exports = {
  verifyPO: (poNumber) => {
    return poData[poNumber] || { matched: false };
  }
};
