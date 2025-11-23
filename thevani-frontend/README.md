# THEVANI-MVP Frontend

A modern, interactive web interface for testing the THEVANI-MVP invoice verification backend.

## 📋 Features

- ✅ Clean, modern UI with gradient design
- ✅ Real-time invoice verification
- ✅ Detailed validation breakdown
- ✅ Trust score visualization
- ✅ Pre-loaded test data for quick testing
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Full response JSON display

## 🚀 Quick Start

### Prerequisites
- Backend server running on `http://localhost:5000`
- Node.js installed

### Installation & Run

```bash
cd thevani-frontend
npm install
node server.js
```

The frontend will be available at `http://localhost:3000`

## 📝 Usage

### Method 1: Manual Input
1. Fill in the invoice details:
   - Seller GSTIN
   - Buyer GSTIN
   - Buyer Name
   - PO Number
   - Invoice Date
   - Seasonality Risk (0-100)
2. Click "Verify Invoice"
3. View the results

### Method 2: Quick Test Data
Click one of the preset buttons:
- **Good Buyer (APPROVED)** - Tests a reliable buyer with matched PO
- **High Risk (REJECTED)** - Tests a high-risk buyer with unmatched PO

## 📊 What You'll See

### Trust Score Section
- **Score (0-100)**: Overall trust rating
- **Decision**: APPROVED / CONDITIONAL / REJECTED
- **Status Indicator**: ✅ / ⚠️ / ❌

### Validation Details
- **Buyer Information**: Name, invoice age, seasonality risk
- **GST Status**: Active status, invoice match
- **PO Status**: GRN matching, GRN number
- **Disputes**: Pending cases, severity level

### Full Response
Complete JSON response from the backend for debugging

## 🧪 Test Scenarios

### Good Buyer Scenario
```
Buyer: ABC Components Pvt Ltd
GSTIN: 29ABCDE1234F1Z5
PO: PO123 (Matched)
Disputes: None
Expected: APPROVED (Score: 80+)
```

### High-Risk Scenario
```
Buyer: XYZ Retail Hub
GSTIN: 29XYZ9876K2L8
PO: PO500 (Not Matched)
Disputes: 3 (HIGH severity)
Expected: REJECTED (Score: <55)
```

## 🎨 UI Components

- **Header**: Title and subtitle
- **Form Card**: Input fields for invoice data
- **Info Card**: Quick reference for test data
- **Trust Score Card**: Visual display of scoring result
- **Validation Card**: Detailed validation breakdown
- **Response Card**: Raw JSON response

## 🔧 Customization

Edit `index.html` to customize:
- Colors (search for `#667eea` and `#764ba2`)
- Text labels and titles
- Form fields
- Validation rules

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 1024px - 1199px
- Mobile: < 1024px

## 🌐 CORS Configuration

The frontend connects to the backend via CORS. The backend should have:
```javascript
app.use(cors());
```

## ⚠️ Error Handling

If you see an error message like "Failed to connect to backend":
1. Make sure backend is running: `node server.js` (in thevani-mvp folder)
2. Backend should be on `http://localhost:5000`
3. Check browser console (F12) for detailed errors

## 📋 Available Test Data

### Good Buyer
- **GSTIN**: 29ABCDE1234F1Z5
- **Name**: ABC Components Pvt Ltd
- **On-time Payment**: 78%
- **Disputes**: None

### High-Risk Buyer
- **GSTIN**: 29XYZ9876K2L8
- **Name**: XYZ Retail Hub
- **On-time Payment**: 52%
- **Disputes**: 3 (HIGH)

### Good PO
- **Number**: PO123
- **GRN**: GRN778
- **Matched**: Yes

### Bad PO
- **Number**: PO500
- **GRN**: GRN999
- **Matched**: No

## 🎯 Scoring Breakdown

The backend calculates trust score based on:
- Dispute Severity: 40%
- Payment History: 20%
- GST Validity: 10%
- PO Match: 10%
- Invoice Age: 5%
- Seasonality Risk: 15%

## 🚀 Future Enhancements

- [ ] Export results to PDF
- [ ] Batch invoice processing
- [ ] Email notifications
- [ ] User authentication
- [ ] Dashboard with analytics
- [ ] Historical data storage

## 📞 Support

For backend issues, check: `/thevani-mvp/README.md`

---

**Version**: 1.0.0  
**Last Updated**: November 2024
