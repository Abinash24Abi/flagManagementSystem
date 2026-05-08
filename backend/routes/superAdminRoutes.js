const express = require("express");
const router = express.Router();
const Organization = require("../models/Organization");

const SUPER_ADMIN = {
  email: "admin@gmail.com",
  password: "123456",
};

// Login for Super Admin
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === SUPER_ADMIN.email && password === SUPER_ADMIN.password) {
    return res.json({
      success: true,
      role: "super_admin",
      msg: "Welcome Super Admin"
    });
  }

  res.status(401).json({
    success: false,
    msg: "Invalid credentials"
  });
});

// Create Organization
router.post("/organization", async (req, res) => {
  try {
    const org = await Organization.create({
      name: req.body.name,
    });
    res.status(201).json(org);
  } catch (err) {
    res.status(500).json({ msg: "Error creating organization", error: err.message });
  }
});

// Get all Organizations
router.get("/organizations", async (req, res) => {
  try {
    const orgs = await Organization.find();
    res.json(orgs);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching organizations" });
  }
});

module.exports = router;
