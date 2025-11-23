const gstService = require("../services/gstService");
const poService = require("../services/poService");
const samadhaanService = require("../services/samadhaanService");

module.exports = {
  runValidation: async (invoice) => {
    const {
      seller_gstin,
      buyer_gstin,
      buyer_name,
      po_number,
      invoice_date,
      buyer_seasonality_risk = 40
    } = invoice;

    const today = new Date();
    const invDate = new Date(invoice_date);
    const invoiceAge = Math.floor((today - invDate) / (1000 * 60 * 60 * 24));

    return {
      gst: gstService.verifyGST(buyer_gstin),
      po: poService.verifyPO(po_number),
      samadhaan: samadhaanService.checkDisputes(buyer_name),
      invoice_age_days: invoiceAge,
      buyer_seasonality_risk,
      buyer_name
    };
  }
};
