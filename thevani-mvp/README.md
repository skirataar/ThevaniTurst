# THEVANI-MVP Backend

A lightweight Node.js Express backend for invoice verification, buyer trust scoring, and dispute management.

## 📂 Project Structure

```
thevani-mvp/
├── package.json
├── server.js                    # Express server & main endpoint
├── /data                        # Mock data files
│   ├── buyer_history.json      # Buyer payment history
│   ├── gst_data.json           # GST verification data
│   ├── po_grn.json             # PO/GRN matching data
│   └── samadhaan.json          # Dispute records
├── /services                    # Business logic services
│   ├── gstService.js           # GST verification
│   ├── poService.js            # PO/GRN verification
│   ├── samadhaanService.js     # Dispute lookup
│   └── scoringService.js       # Trust Index calculation
└── /utils                       # Utility functions
    └── invoiceValidator.js     # Invoice validation pipeline
```

## 🚀 Quick Start

### Installation
```bash
cd thevani-mvp
npm install
```

### Development
```bash
npm run dev
# or
node server.js
```

The server will start on **port 5000**.

### Production
```bash
npm start
```

## 📡 API Endpoints

### GET `/`
Health check endpoint.

**Response:**
```
THEVANI-MVP RUNNING
```

### POST `/verify-invoice`
Main endpoint for invoice verification and trust scoring.

**Request Body:**
```json
{
  "seller_gstin": "29SELLER123456Z0",
  "buyer_gstin": "29ABCDE1234F1Z5",
  "buyer_name": "ABC Components Pvt Ltd",
  "po_number": "PO123",
  "invoice_date": "2024-11-15",
  "buyer_seasonality_risk": 30
}
```

**Response:**
```json
{
  "message": "Invoice processed",
  "validation": {
    "gst": { ... },
    "po": { ... },
    "samadhaan": { ... },
    "invoice_age_days": 8,
    "buyer_seasonality_risk": 30,
    "buyer_name": "ABC Components Pvt Ltd"
  },
  "trustIndex": {
    "trust_score": 89,
    "decision": "APPROVED"
  }
}
```

## 🔍 Features

### 1. Invoice Validation
- GST verification (seller & buyer)
- PO/GRN matching
- Samadhaan dispute lookup
- Invoice age calculation

### 2. Trust Index Scoring
The system calculates a weighted trust score based on:
- **Dispute Severity** (40%) - HIGH/MEDIUM/LOW/NONE
- **Payment History** (20%) - On-time payment percentage
- **GST Validity** (10%) - Active status + invoice match
- **PO Match** (10%) - GRN matching
- **Invoice Age** (5%) - Penalty if >90 days
- **Buyer Seasonality Risk** (15%) - Risk assessment

**Decision Logic:**
- Score ≥ 75: **APPROVED**
- Score 55-74: **CONDITIONAL**
- Score < 55: **REJECTED**

### 3. Mock Data
All data is stored in JSON files for quick testing:
- `gst_data.json`: GST registration info
- `buyer_history.json`: Payment patterns
- `po_grn.json`: PO-GRN mappings
- `samadhaan.json`: Pending disputes

## 🧪 Test Examples

### Test Case 1: Good Buyer (APPROVED)
```bash
curl -X POST http://localhost:5000/verify-invoice \
  -H "Content-Type: application/json" \
  -d '{
    "seller_gstin": "29SELLER123456Z0",
    "buyer_gstin": "29ABCDE1234F1Z5",
    "buyer_name": "ABC Components Pvt Ltd",
    "po_number": "PO123",
    "invoice_date": "2024-11-15",
    "buyer_seasonality_risk": 30
  }'
```

**Result:** Trust Score: 89, Decision: **APPROVED**

### Test Case 2: High-Risk Buyer (REJECTED)
```bash
curl -X POST http://localhost:5000/verify-invoice \
  -H "Content-Type: application/json" \
  -d '{
    "seller_gstin": "29SELLER123456Z0",
    "buyer_gstin": "29XYZ9876K2L8",
    "buyer_name": "XYZ Retail Hub",
    "po_number": "PO500",
    "invoice_date": "2024-08-15",
    "buyer_seasonality_risk": 70
  }'
```

**Result:** Trust Score: 32, Decision: **REJECTED**

## 🛠 Technical Stack

- **Framework:** Express.js 4.18.2
- **Runtime:** Node.js
- **CORS:** Enabled
- **Dev Tool:** Nodemon
- **Data:** JSON files (no database)

## 📝 Dependencies

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "uuid": "^9.0.0"
}
```

**Dev Dependencies:**
```json
{
  "nodemon": "^3.0.0"
}
```

## ✅ Verification Checklist

- ✅ All files created per specification
- ✅ Directory structure matches requirements
- ✅ npm install completes without errors
- ✅ Server runs on port 5000
- ✅ `/verify-invoice` endpoint operational
- ✅ Mock data integrated correctly
- ✅ Trust scoring logic working
- ✅ APPROVED/CONDITIONAL/REJECTED decisions functional
- ✅ CORS enabled
- ✅ JSON body parsing enabled

## 📊 Data Model

### GST Data
```json
{
  "gstin": {
    "business_name": "string",
    "active": boolean,
    "last_filed": "YYYY-MM-DD",
    "invoice_match": boolean
  }
}
```

### Buyer History
```json
{
  "buyer_name": {
    "avg_payment_days": number,
    "on_time_percentage": number,
    "delayed_percentage": number
  }
}
```

### PO/GRN
```json
{
  "po_number": {
    "grn_number": "string",
    "quantity": number,
    "matched": boolean
  }
}
```

### Samadhaan Disputes
```json
{
  "buyer_name": {
    "pending_cases": number,
    "severity": "NONE|LOW|MEDIUM|HIGH"
  }
}
```

## 🔄 Request Flow

```
POST /verify-invoice
    ↓
invoiceValidator.runValidation(invoiceData)
    ↓
    ├→ gstService.verifyGST(buyer_gstin)
    ├→ poService.verifyPO(po_number)
    ├→ samadhaanService.checkDisputes(buyer_name)
    ├→ Calculate invoice_age_days
    └→ Return validation object
    ↓
scoringService.calculateTrustIndex(validation)
    ↓
    ├→ Map severity to score
    ├→ Extract payment score
    ├→ Calculate age penalty
    ├→ Compute weighted composite score
    └→ Return { trust_score, decision }
    ↓
Response: { message, validation, trustIndex }
```

## 🚫 Error Handling

All errors are caught and returned with status 500:
```json
{
  "error": "Internal server error"
}
```

## 📧 Contact & Support

For questions or issues, refer to the specification document.

---

**Version:** 1.0.0  
**Last Updated:** November 2024
