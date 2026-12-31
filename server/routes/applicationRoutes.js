
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");

// GET - Get all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1
    });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications"
    });
  }
});

// POST - Add a new application
router.post("/", async (req, res) => {
  try {
    const { company, position, status } = req.body;

    if (!company?.trim() || !position?.trim()) {
      return res.status(400).json({
        message: "Company and position are required"
      });
    }

    const application = await Application.create({
      company: company.trim(),
      position: position.trim(),
      status: status || "Applied"
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// PUT - Update an application
router.put("/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE - Delete an application
router.delete("/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json({
      message: "Application deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
