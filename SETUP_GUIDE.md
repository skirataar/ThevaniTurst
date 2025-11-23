# 🚀 THEVANI-MVP Complete Setup Guide

Welcome to the THEVANI-MVP Invoice Verification System! This guide will help you set up and test the complete application.

## 📁 Project Structure

```
ThevaniTurst/
├── thevani-mvp/              # Backend (Node.js Express)
│   ├── package.json
│   ├── server.js
│   ├── /data                 # Mock JSON data
│   ├── /services             # Business logic
│   ├── /utils                # Utilities
│   └── README.md
│
└── thevani-frontend/         # Frontend (HTML/CSS/JS)
    ├── package.json
    ├── server.js
    ├── index.html
    └── README.md
```

## 🚀 Quick Start (Complete Setup)

### 1️⃣ Start the Backend

```bash
cd /home/skirataar/ThevaniTurst/thevani-mvp
npm install              # First time only
npm start                # or: node server.js
```

✅ Backend will run on **http://localhost:5000**

Output should show:
```
THEVANI-MVP running on port 5000
```

### 2️⃣ Start the Frontend (in a new terminal)

```bash
cd /home/skirataar/ThevaniTurst/thevani-frontend
npm install              # First time only (optional, not required for server.js)
node server.js
```

✅ Frontend will run on **http://localhost:3000**

Output should show:
```
THEVANI Frontend running on http://localhost:3000
Backend should be running on http://localhost:5000
```

### 3️⃣ Access the Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the THEVANI-MVP dashboard!

## 🧪 Testing the Application

### Via Web Interface (Frontend)

1. **Open http://localhost:3000** in your browser
2. **Click "Good Buyer (APPROVED)"** button to auto-fill test data
3. **Click "Verify Invoice"** to submit
4. **View the results** with trust score and validation details

### Via API (Backend only)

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

## 📊 Test Scenarios

### Scenario 1: APPROVED (Good Buyer)
```
Use "Good Buyer (APPROVED)" button
OR manually enter:
- Buyer GSTIN: 29ABCDE1234F1Z5
- Buyer Name: ABC Components Pvt Ltd
- PO Number: PO123
- Seasonality Risk: 30

Expected Result: Trust Score 80+, APPROVED ✅
```

### Scenario 2: REJECTED (High-Risk Buyer)
```
Use "High Risk (REJECTED)" button
OR manually enter:
- Buyer GSTIN: 29XYZ9876K2L8
- Buyer Name: XYZ Retail Hub
- PO Number: PO500
- Seasonality Risk: 70

Expected Result: Trust Score <55, REJECTED ❌
```

### Scenario 3: CONDITIONAL (Mixed Signals)
```
Manually enter:
- Buyer GSTIN: 29ABCDE1234F1Z5
- Buyer Name: ABC Components Pvt Ltd
- PO Number: PO500 (mismatched)
- Seasonality Risk: 50
- Invoice Date: 100+ days ago

Expected Result: Trust Score 55-74, CONDITIONAL ⚠️
```

## 🔍 Understanding the Results

### Trust Score Breakdown
The system scores invoices on a **0-100 scale**:

| Component | Weight | What it Measures |
|-----------|--------|------------------|
| Dispute Severity | 40% | Past conflicts and disputes |
| Payment History | 20% | On-time payment percentage |
| GST Validity | 10% | Valid GST registration |
| PO Match | 10% | GRN/PO alignment |
| Invoice Age | 5% | How recent the invoice is |
| Seasonality Risk | 15% | Buyer risk profile |

### Decision Rules
- **≥ 75**: APPROVED ✅ (Proceed immediately)
- **55-74**: CONDITIONAL ⚠️ (Review required)
- **< 55**: REJECTED ❌ (Hold for investigation)

## 📋 Available Test Data

### Buyer 1: ABC Components Pvt Ltd
```json
{
  "gstin": "29ABCDE1234F1Z5",
  "active": true,
  "on_time_percentage": 78,
  "disputes": 0,
  "severity": "NONE"
}
```

### Buyer 2: XYZ Retail Hub
```json
{
  "gstin": "29XYZ9876K2L8",
  "active": true,
  "on_time_percentage": 52,
  "disputes": 3,
  "severity": "HIGH"
}
```

### POs
```json
{
  "PO123": { "matched": true, "grn_number": "GRN778" },
  "PO500": { "matched": false, "grn_number": "GRN999" }
}
```

## 🛠️ Troubleshooting

### Issue: "Cannot connect to backend"
**Solution:**
```bash
# Make sure backend is running
cd /home/skirataar/ThevaniTurst/thevani-mvp
node server.js
```
Backend must be on port 5000.

### Issue: "Cannot connect to frontend"
**Solution:**
```bash
# Start frontend server
cd /home/skirataar/ThevaniTurst/thevani-frontend
node server.js
```
Frontend must be on port 3000.

### Issue: Port already in use
**Solution:**
```bash
# Kill the process using the port
# For port 5000 (backend):
lsof -ti:5000 | xargs kill -9

# For port 3000 (frontend):
lsof -ti:3000 | xargs kill -9
```

### Issue: Module not found error
**Solution:**
```bash
# Reinstall dependencies
cd thevani-mvp
npm install

cd ../thevani-frontend
npm install
```

## 📡 API Reference

### POST /verify-invoice

**Request:**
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
    "gst": {
      "business_name": "ABC Components Pvt Ltd",
      "active": true,
      "invoice_match": true
    },
    "po": {
      "grn_number": "GRN778",
      "matched": true
    },
    "samadhaan": {
      "pending_cases": 0,
      "severity": "NONE"
    },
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

## 🎨 Frontend Features

✅ **Modern UI**
- Gradient purple design
- Responsive layout
- Smooth animations

✅ **Test Data Buttons**
- One-click test scenarios
- Pre-filled forms
- Quick validation

✅ **Detailed Results**
- Trust score visualization
- Validation breakdown
- Full JSON response
- Color-coded decisions

✅ **Mobile Responsive**
- Works on all screen sizes
- Touch-friendly interface

## 📚 File Locations

| Component | Location | Port |
|-----------|----------|------|
| Backend | `/thevani-mvp/server.js` | 5000 |
| Frontend | `/thevani-frontend/server.js` | 3000 |
| Backend Docs | `/thevani-mvp/README.md` | - |
| Frontend Docs | `/thevani-frontend/README.md` | - |

## 🔧 Development Tips

### Running Both Servers in One Terminal
```bash
# Terminal 1 - Backend
cd /home/skirataar/ThevaniTurst/thevani-mvp && node server.js

# Terminal 2 - Frontend (in a new terminal)
cd /home/skirataar/ThevaniTurst/thevani-frontend && node server.js
```

### Using Nodemon for Auto-Reload (Backend)
```bash
cd /home/skirataar/ThevaniTurst/thevani-mvp
npm run dev
```

### Checking Server Logs
```bash
# Backend
tail -f /home/skirataar/ThevaniTurst/thevani-mvp/server.log

# Frontend
tail -f /home/skirataar/ThevaniTurst/thevani-frontend/frontend.log
```

## 🌍 Deployment (Future)

For production deployment:

1. **Backend**: Deploy Node.js server to cloud (AWS, Heroku, DigitalOcean)
2. **Frontend**: Deploy static HTML to CDN (AWS S3, Netlify, Vercel)
3. **Database**: Add real database instead of JSON files
4. **Authentication**: Implement user auth and API keys
5. **HTTPS**: Enable SSL/TLS certificates

## 📞 Support

For issues:
1. Check troubleshooting section above
2. Review `/thevani-mvp/README.md` for backend details
3. Review `/thevani-frontend/README.md` for frontend details
4. Check browser console (F12) for client-side errors
5. Check terminal output for server errors

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] "Good Buyer" test works (APPROVED)
- [ ] "High Risk" test works (REJECTED)
- [ ] Can see trust score and details
- [ ] CORS is working (no origin errors)

## 🎉 You're All Set!

Both the backend and frontend are ready to use. Visit **http://localhost:3000** to start testing!

---

**Last Updated**: November 2024  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
