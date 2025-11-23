const buyerHistory = require("../data/buyer_history.json");

function mapSeverityToScore(severity) {
  switch (severity) {
    case "HIGH": return 10;
    case "MEDIUM": return 40;
    case "LOW": return 70;
    default: return 100;
  }
}

module.exports = {
  calculateTrustIndex: (v) => {
    // Extract scores from validation
    const gstScore = v.gst.active && v.gst.invoice_match ? 90 : 50;
    const poScore = v.po.matched ? 100 : 40;

    const disputeScore = mapSeverityToScore(v.samadhaan.severity);

    const buyer = v.buyer_name;
    const history = buyerHistory[buyer] || { on_time_percentage: 50 };

    const paymentScore = history.on_time_percentage;

    const agePenalty = v.invoice_age_days > 90 ? 20 : 0;

    // Weighted composite score
    const trust = Math.round(
        disputeScore * 0.40 +
        paymentScore * 0.20 +
        gstScore * 0.10 +
        poScore * 0.10 +
        (100 - agePenalty) * 0.05 +
        (100 - v.buyer_seasonality_risk) * 0.15
    );

    return {
      trust_score: trust,
      decision:
        trust >= 75 ? "APPROVED" :
        trust >= 55 ? "CONDITIONAL" :
        "REJECTED"
    };
  }
};
