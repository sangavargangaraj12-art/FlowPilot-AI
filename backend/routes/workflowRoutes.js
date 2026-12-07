
import express from "express";
import mongoose from "mongoose";
import Workflow from "../models/Workflow.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All workflow routes require authentication
router.use(protect);

// GET: Fetch workflows belonging to the logged-in user
router.get("/", async (req, res) => {
  try {
    const workflows = await Workflow.find({
      owner: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: workflows.length,
      workflows,
    });
  } catch (error) {
    console.error("Fetch workflows error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch workflows.",
    });
  }
});

// GET: Fetch one workflow belonging to the logged-in user
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid workflow ID.",
      });
    }

    const workflow = await Workflow.findOne({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found.",
      });
    }

    res.status(200).json({
      success: true,
      workflow,
    });
  } catch (error) {
    console.error("Fetch workflow error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch workflow.",
    });
  }
});

// POST: Create a workflow for the logged-in user
router.post("/", async (req, res) => {
  try {
    const {
      name,
      description,
      trigger,
      status,
      nodes,
      edges,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Workflow name is required.",
      });
    }

    const workflow = await Workflow.create({
      owner: req.user.id,
      name: name.trim(),
      description,
      trigger,
      status,
      nodes: nodes || [],
      edges: edges || [],
    });

    res.status(201).json({
      success: true,
      message: "Workflow created successfully.",
      workflow,
    });
  } catch (error) {
    console.error("Create workflow error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create workflow.",
    });
  }
});

// PUT: Update only the logged-in user's workflow
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid workflow ID.",
      });
    }

    const allowedFields = [
      "name",
      "description",
      "trigger",
      "status",
      "nodes",
      "edges",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (
      updates.name !== undefined &&
      (typeof updates.name !== "string" || !updates.name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Workflow name cannot be empty.",
      });
    }

    if (updates.name) {
      updates.name = updates.name.trim();
    }

    const workflow = await Workflow.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workflow updated successfully.",
      workflow,
    });
  } catch (error) {
    console.error("Update workflow error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update workflow.",
    });
  }
});

// DELETE: Delete only the logged-in user's workflow
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid workflow ID.",
      });
    }

    const workflow = await Workflow.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Workflow deleted successfully.",
    });
  } catch (error) {
    console.error("Delete workflow error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete workflow.",
    });
  }
});

export default router;
