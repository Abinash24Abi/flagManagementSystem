const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const FeatureFlag = require("../models/FeatureFlag");

// Create or Update Feature Flag (Protected)
router.post("/", auth, async (req, res) => {
  try {
    const { feature_key, enabled, description } = req.body;
    
    // Check if it already exists for this organization
    let feature = await FeatureFlag.findOne({ 
      feature_key, 
      organization: req.user.organization 
    });

    if (feature) {
      feature.enabled = enabled !== undefined ? enabled : feature.enabled;
      feature.description = description || feature.description;
      feature.updatedAt = Date.now();
      await feature.save();
      return res.json(feature);
    }

    feature = await FeatureFlag.create({
      feature_key,
      enabled,
      description,
      organization: req.user.organization,
    });

    res.status(201).json(feature);
  } catch (err) {
    res.status(500).json({ msg: "Error processing feature flag", error: err.message });
  }
});

// Get all feature flags for the logged-in admin's organization
router.get("/", auth, async (req, res) => {
  try {
    const features = await FeatureFlag.find({ organization: req.user.organization });
    res.json(features);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching feature flags" });
  }
});

// Delete a feature flag
router.delete("/:id", auth, async (req, res) => {
  try {
    await FeatureFlag.findOneAndDelete({ 
      _id: req.params.id, 
      organization: req.user.organization 
    });
    res.json({ msg: "Feature flag removed" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting feature flag" });
  }
});

// Public Endpoint: Check if a feature is enabled for a specific organization
router.get("/check/:key/:orgId", async (req, res) => {
  try {
    const feature = await FeatureFlag.findOne({
      feature_key: req.params.key,
      organization: req.params.orgId,
    });

    if (!feature) {
      return res.json({
        enabled: false,
        msg: "Feature not found"
      });
    }

    res.json({
      enabled: feature.enabled,
    });
  } catch (err) {
    res.status(500).json({ msg: "Error checking feature flag status" });
  }
});

module.exports = router;
