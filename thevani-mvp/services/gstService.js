const gstData = require("../data/gst_data.json");

module.exports = {
  verifyGST: (gstin) => {
    return gstData[gstin] || { active: false, invoice_match: false };
  }
};
