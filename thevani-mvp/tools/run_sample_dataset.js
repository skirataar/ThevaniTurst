const fs = require('fs');
const path = require('path');
const invoiceValidator = require('../utils/invoiceValidator');
const scoringService = require('../services/scoringService');

const CSV_PATH = path.join(__dirname, '..', 'data', 'sample_dataset.csv');

function parseCsv(content) {
  const lines = content.split(/\r?\n/).filter(Boolean);
  const header = lines.shift().split(',').map(h => h.trim());
  return lines.map(line => {
    const cols = line.split(',').map(c => c.trim());
    const obj = {};
    header.forEach((h, i) => obj[h] = cols[i] === undefined ? '' : cols[i]);
    return obj;
  });
}

function toInvoicePayload(row) {
  return {
    seller_gstin: row.seller_gstin || row.seller_gstin || row.seller_gstin,
    buyer_gstin: row.buyer_gstin,
    buyer_name: row.buyer_name,
    po_number: row.po_number,
    invoice_date: row.invoice_date,
    buyer_seasonality_risk: Number(row.buyer_seasonality_risk) || 40
  };
}

async function run() {
  if (!fs.existsSync(CSV_PATH)) {
    console.error('sample_dataset.csv not found at', CSV_PATH);
    process.exit(1);
  }

  const content = fs.readFileSync(CSV_PATH, 'utf8');
  const rows = parseCsv(content);

  console.log(`Loaded ${rows.length} rows from sample_dataset.csv\n`);

  for (const r of rows) {
    const invoice = toInvoicePayload(r);
    try {
      const validation = await invoiceValidator.runValidation(invoice);
      const trust = scoringService.calculateTrustIndex(validation);
      console.log('Invoice:', r.invoice_id || r.invoice_date);
      console.log('  Buyer:', validation.buyer_name);
      console.log('  PO:', invoice.po_number);
      console.log('  Invoice Age (days):', validation.invoice_age_days);
      console.log('  Trust Score:', trust.trust_score, '-', trust.decision);
      console.log('-----');
    } catch (err) {
      console.error('Error processing row', r.invoice_id, err.message);
    }
  }
}

run();
