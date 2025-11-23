const samadhaan = require("../data/samadhaan.json");

module.exports = {
  checkDisputes: (buyerName) => {
    return samadhaan[buyerName] || { severity: "NONE", pending_cases: 0 };
  }
};
