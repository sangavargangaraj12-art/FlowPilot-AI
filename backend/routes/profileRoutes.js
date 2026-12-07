
import express from "express";
import Profile from "../models/Profile.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All profile routes require authentication.
router.use(protect);

// GET: Fetch the logged-in user's profile.
router.get("/", async (req, res) => {
  try {
    let profile = await Profile.findOne({ owner: req.user.id });

    // Preserve and claim an existing legacy profile if available.
    if (!profile) {
      profile = await Profile.findOneAndUpdate(
        { owner: { $exists: false } },
        { $set: { owner: req.user.id } },
        { new: true }
      );
    }

    // Create a new profile if no existing profile is available.
    if (!profile) {
      const userProfile = await Profile.create({
        owner: req.user.id,
        name: "FlowPilot User",
        email: "",
        workspaceName: "FlowPilot Workspace",
        workspaceDescription: "",
      });

      profile = userProfile;
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve profile.",
    });
  }
});

// PUT: Update only the logged-in user's profile.
router.put("/", async (req, res) => {
  try {
    const { name, email, workspaceName, workspaceDescription } = req.body;

    const profile = await Profile.findOneAndUpdate(
      { owner: req.user.id },
      {
        $set: {
          name,
          email,
          workspaceName,
          workspaceDescription,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found. Load your profile first.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      profile,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
});

export default router;
