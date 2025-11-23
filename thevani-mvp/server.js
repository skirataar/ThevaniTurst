const express = require("express");
const cors = require("cors");
const invoiceValidator = require("./utils/invoiceValidator");
const scoringService = require("./services/scoringService");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("THEVANI-MVP RUNNING");
});

/**
 * MAIN ENDPOINT
 * /verify-invoice
 */
app.post("/verify-invoice", async (req, res) => {
  try {
    const invoiceData = req.body;

    // Step 1: Validate invoice (GST, PO/GRN, Samadhaan)
    const validation = await invoiceValidator.runValidation(invoiceData);

    // Step 2: Calculate buyer trust index
    const trustIndex = scoringService.calculateTrustIndex(validation);

    return res.json({
      message: "Invoice processed",
      validation,
      trustIndex
    });

  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`THEVANI-MVP running on port ${PORT}`));
