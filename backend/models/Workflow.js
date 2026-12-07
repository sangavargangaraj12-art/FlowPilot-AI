
import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema(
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
    },

    description: {
      type: String,
      default: "",
    },

    trigger: {
      type: String,
      default: "Manual",
    },

    status: {
      type: String,
      enum: ["Active", "Draft", "Inactive"],
      default: "Draft",
    },

    nodes: {
      type: Array,
      default: [],
    },

    edges: {
      type: Array,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Workflow = mongoose.model("Workflow", workflowSchema);

export default Workflow;
