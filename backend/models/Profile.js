
import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      default: "FlowPilot User",
    },

    email: {
      type: String,
      trim: true,
      default: "",
    },

    workspaceName: {
      type: String,
      trim: true,
      default: "FlowPilot Workspace",
    },

    workspaceDescription: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;
