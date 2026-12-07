
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  X,
  Plus,
  RefreshCw,
  Workflow,
  Clock,
  Pencil,
  Trash2,
  GitBranch,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/workflows";

function Workflows() {
  const navigate = useNavigate();

  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    trigger: "Manual",
    status: "Draft",
  });

  const fetchWorkflows = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setWorkflows(response.data.workflows || []);
    } catch (error) {
      console.error("Failed to fetch workflows:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      trigger: "Manual",
      status: "Draft",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }

      resetForm();
      fetchWorkflows();
    } catch (error) {
      console.error("Failed to save workflow:", error);
      alert("Unable to save workflow. Please try again.");
    }
  };

  const handleEdit = (workflow) => {
    setFormData({
      name: workflow.name || "",
      description: workflow.description || "",
      trigger: workflow.trigger || "Manual",
      status: workflow.status || "Draft",
    });

    setEditingId(workflow._id);
    setShowForm(true);
  };

  const handleBuild = (workflow) => {
    navigate(`/workflow-builder/${workflow._id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workflow?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchWorkflows();
    } catch (error) {
      console.error("Failed to delete workflow:", error);
      alert("Unable to delete workflow.");
    }
  };

  const activeCount = workflows.filter(
    (workflow) => workflow.status === "Active"
  ).length;

  const draftCount = workflows.filter(
    (workflow) => workflow.status === "Draft"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Workflows</h1>
          <p className="text-gray-400 text-sm mt-2">
            Create and manage your saved automation workflows.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchWorkflows}
            className="flex items-center gap-2 bg-[#18181b] border border-white/10 px-4 py-2 rounded-lg hover:bg-white/10"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
          >
            <Plus size={18} />
            Create Workflow
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#18181b] border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Total Workflows</p>
          <h2 className="text-3xl font-bold mt-2">{workflows.length}</h2>
        </div>

        <div className="bg-[#18181b] border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Active Workflows</p>
          <h2 className="text-3xl font-bold text-green-400 mt-2">
            {activeCount}
          </h2>
        </div>

        <div className="bg-[#18181b] border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Draft Workflows</p>
          <h2 className="text-3xl font-bold text-yellow-400 mt-2">
            {draftCount}
          </h2>
        </div>
      </div>

      {showForm && (
        <div className="bg-[#18181b] border border-white/10 rounded-xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold">
              {editingId ? "Edit Workflow" : "Create New Workflow"}
            </h2>

            <button onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Workflow Name
              </label>
              <input
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter workflow name"
                className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe your workflow"
                rows="3"
                className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3 outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Trigger
                </label>
                <select
                  value={formData.trigger}
                  onChange={(e) =>
                    setFormData({ ...formData, trigger: e.target.value })
                  }
                  className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3"
                >
                  <option value="Manual">Manual</option>
                  <option value="New Ticket">New Ticket</option>
                  <option value="New Document">New Document</option>
                  <option value="Scheduled">Scheduled</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full bg-[#09090b] border border-white/10 rounded-lg p-3"
                >
                  <option value="Draft">Draft</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg"
              >
                {editingId ? "Update Workflow" : "Save Workflow"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="bg-white/10 px-5 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-[#18181b] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-white/10">
          <h2 className="font-semibold">Your Workflows</h2>
        </div>

        {loading ? (
          <p className="p-8 text-center text-gray-400">
            Loading workflows...
          </p>
        ) : workflows.length === 0 ? (
          <div className="p-10 text-center">
            <Workflow size={40} className="mx-auto text-gray-500 mb-3" />
            <p className="text-gray-300">No workflows created yet.</p>
            <p className="text-gray-500 text-sm mt-2">
              Create your first workflow to get started.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {workflows.map((workflow) => (
              <div
                key={workflow._id}
                className="p-5 flex flex-wrap justify-between items-center gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500/10 p-3 rounded-lg">
                    <Workflow className="text-purple-400" size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold">{workflow.name}</h3>
                    <p className="text-gray-400 text-sm mt-1">
                      {workflow.description || "No description"}
                    </p>
                    <p className="text-gray-500 text-xs mt-2 flex items-center gap-2">
                      <Clock size={13} />
                      Trigger: {workflow.trigger}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      workflow.status === "Active"
                        ? "bg-green-500/10 text-green-400"
                        : workflow.status === "Draft"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    {workflow.status}
                  </span>

                  <button
                    onClick={() => handleBuild(workflow)}
                    className="flex items-center gap-2 bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 px-3 py-2 rounded-lg text-sm"
                    title="Open visual workflow builder"
                  >
                    <GitBranch size={16} />
                    Build
                  </button>

                  <button
                    onClick={() => handleEdit(workflow)}
                    className="p-2 text-gray-400 hover:text-purple-400"
                    title="Edit workflow details"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(workflow._id)}
                    className="p-2 text-gray-400 hover:text-red-400"
                    title="Delete workflow"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Workflows;
