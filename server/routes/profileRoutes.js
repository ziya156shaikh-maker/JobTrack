
const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

// Get saved profile
router.get("/", async (req, res) => {
  try {
    const profile = await Profile.findOne();

    res.json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch profile"
    });
  }
});

// Save or update profile
router.put("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !name.trim() || !email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    const profile = await Profile.findOneAndUpdate(
      {},
      req.body,
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    res.json({
      success: true,
      message: "Profile saved successfully",
      profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
