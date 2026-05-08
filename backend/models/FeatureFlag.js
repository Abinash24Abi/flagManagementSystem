const mongoose = require("mongoose");

const featureFlagSchema = new mongoose.Schema({
  feature_key: {
    type: String,
    required: true,
  },
  enabled: {
    type: Boolean,
    default: false,
  },
  description: {
    type: String,
  },
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

// Ensure feature keys are unique per organization
featureFlagSchema.index({ feature_key: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model("FeatureFlag", featureFlagSchema);
