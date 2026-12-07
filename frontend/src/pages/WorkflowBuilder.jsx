
import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  Handle,
  Position,
} from "@xyflow/react";

import {
  Save,
  ArrowLeft,
  RefreshCw,
  Zap,
  GitBranch,
  Settings,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import "@xyflow/react/dist/style.css";

const API_URL = "http://localhost:5000/api/workflows";

const handleStyle = {
  width: 13,
  height: 13,
  border: "2px solid white",
  zIndex: 10,
};

// TRIGGER NODE
function TriggerNode({ data }) {
  return (
    <div className="bg-[#18181b] border border-green-500 rounded-xl p-4 min-w-48 shadow-lg">
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ ...handleStyle, background: "#22c55e" }}
      />

      <div className="flex items-center gap-2 mb-2">
        <span className="text-green-400 text-lg">⚡</span>
        <span className="font-semibold text-white">Trigger</span>
      </div>

      <p className="text-sm text-gray-300">{data.label}</p>

      <p className="text-xs text-green-400 mt-2">
        {data.triggerType || "Not configured"}
      </p>
    </div>
  );
}

// ACTION NODE
function ActionNode({ data }) {
  return (
    <div className="bg-[#18181b] border border-purple-500 rounded-xl p-4 min-w-48 shadow-lg">
      <Handle
        type="target"
        position={Position.Top}
        style={{ ...handleStyle, background: "#a78bfa" }}
      />

      <div className="flex items-center gap-2 mb-2">
        <span className="text-purple-400 text-lg">⚙️</span>
        <span className="font-semibold text-white">Action</span>
      </div>

      <p className="text-sm text-gray-400">{data.label}</p>

      <Handle
        type="source"
        position={Position.Bottom}
        style={{ ...handleStyle, background: "#a78bfa" }}
      />
    </div>
  );
}

// CONDITION NODE
function ConditionNode({ data }) {
  return (
    <div className="bg-[#18181b] border border-yellow-500 rounded-xl p-4 min-w-48 shadow-lg">
      <Handle
        type="target"
        position={Position.Top}
        style={{ ...handleStyle, background: "#eab308" }}
      />

      <div className="flex items-center gap-2 mb-2">
        <span className="text-yellow-400 text-lg">🔀</span>
        <span className="font-semibold text-white">Condition</span>
      </div>

      <p className="text-sm text-gray-400 mb-3">{data.label}</p>

      <div className="flex justify-start text-xs text-green-400 mb-1">
        YES
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="yes"
        style={{
          ...handleStyle,
          left: "30%",
          background: "#22c55e",
        }}
      />

      <div className="flex justify-end text-xs text-red-400">
        NO
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id="no"
        style={{ ...handleStyle, background: "#ef4444" }}
      />
    </div>
  );
}

// NODE TYPES
const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  condition: ConditionNode,
};

const initialNodes = [
  {
    id: "1",
    type: "trigger",
    position: { x: 250, y: 50 },
    data: {
      label: "New Ticket Received",
      triggerType: "New Ticket Received",
      description: "Starts when a customer submits a support ticket.",
    },
  },
  {
    id: "2",
    type: "condition",
    position: { x: 250, y: 220 },
    data: { label: "Is Priority High?" },
  },
  {
    id: "3",
    type: "action",
    position: { x: 80, y: 430 },
    data: { label: "Notify Manager" },
  },
  {
    id: "4",
    type: "action",
    position: { x: 430, y: 430 },
    data: { label: "Assign Support Team" },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    type: "smoothstep",
    style: { stroke: "#a78bfa", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "2",
    sourceHandle: "yes",
    target: "3",
    animated: true,
    type: "smoothstep",
    label: "YES",
    labelStyle: { fill: "#22c55e", fontWeight: 700 },
    labelBgStyle: { fill: "#18181b", fillOpacity: 0.95 },
    style: { stroke: "#22c55e", strokeWidth: 2 },
  },
  {
    id: "e2-4",
    source: "2",
    sourceHandle: "no",
    target: "4",
    animated: true,
    type: "smoothstep",
    label: "NO",
    labelStyle: { fill: "#ef4444", fontWeight: 700 },
    labelBgStyle: { fill: "#18181b", fillOpacity: 0.95 },
    style: { stroke: "#ef4444", strokeWidth: 2 },
  },
];

function WorkflowBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const [workflowName, setWorkflowName] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [notification, setNotification] = useState(null);

  const selectedNode = nodes.find(
    (node) => node.id === selectedNodeId
  );

  // SHOW TOAST NOTIFICATION
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });

    window.setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // LOAD WORKFLOW
  useEffect(() => {
    const fetchWorkflow = async () => {
      setSelectedNodeId(null);

      if (!id) {
        setNodes(initialNodes);
        setEdges(initialEdges);
        setWorkflowName("New Workflow");
        return;
      }

      try {
        setLoading(true);

        const response = await axios.get(`${API_URL}/${id}`);
        const workflow = response.data.workflow;

        setWorkflowName(workflow.name || "Untitled Workflow");
        setNodes(workflow.nodes?.length ? workflow.nodes : initialNodes);
        setEdges(workflow.edges?.length ? workflow.edges : initialEdges);
      } catch (error) {
        console.error("Failed to load workflow:", error);
        showNotification("Unable to load this workflow.", "error");
        navigate("/workflows");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkflow();
  }, [id, navigate]);

  // NODE CHANGES
  const onNodesChange = useCallback((changes) => {
    setNodes((currentNodes) => changes.applyTo(currentNodes));
  }, []);

  // EDGE CHANGES
  const onEdgesChange = useCallback((changes) => {
    setEdges((currentEdges) => changes.applyTo(currentEdges));
  }, []);

  // CONNECT NODES
  const onConnect = useCallback((connection) => {
    let edgeLabel = "";
    let edgeColor = "#a78bfa";

    if (connection.sourceHandle === "yes") {
      edgeLabel = "YES";
      edgeColor = "#22c55e";
    } else if (connection.sourceHandle === "no") {
      edgeLabel = "NO";
      edgeColor = "#ef4444";
    }

    const newEdge = {
      ...connection,
      id: `edge-${Date.now()}`,
      type: "smoothstep",
      animated: true,
      label: edgeLabel,
      labelStyle: {
        fill: edgeColor,
        fontWeight: 700,
      },
      labelBgStyle: {
        fill: "#18181b",
        fillOpacity: 0.95,
      },
      style: {
        stroke: edgeColor,
        strokeWidth: 2,
      },
    };

    setEdges((currentEdges) => addEdge(newEdge, currentEdges));
  }, []);

  // ADD NODE
  const addNode = (type) => {
    const nodeLabels = {
      trigger: "New Trigger",
      condition: "New Condition",
      action: "New Action",
    };

    const newNode = {
      id: `node-${Date.now()}`,
      type,
      position: {
        x: 100 + (nodes.length % 3) * 230,
        y: 100 + Math.floor(nodes.length / 3) * 180,
      },
      data: {
        label: nodeLabels[type],
        ...(type === "trigger"
          ? {
              triggerType: "Manual",
              description: "",
            }
          : {}),
      },
    };

    setNodes((currentNodes) => [...currentNodes, newNode]);

    if (type === "trigger") {
      setSelectedNodeId(newNode.id);
    }
  };

  // UPDATE TRIGGER
  const updateTrigger = (field, value) => {
    setNodes((currentNodes) =>
      currentNodes.map((node) =>
        node.id === selectedNodeId
          ? {
              ...node,
              data: {
                ...node.data,
                [field]: value,
              },
            }
          : node
      )
    );
  };

  // SAVE WORKFLOW OR TRIGGER CONFIGURATION
  const handleSave = async (successMessage = "Workflow saved successfully!") => {
    if (!id) {
      showNotification(
        "Please open an existing workflow before saving.",
        "error"
      );
      return;
    }

    try {
      setSaving(true);

      await axios.put(`${API_URL}/${id}`, {
        nodes,
        edges,
      });

      showNotification(successMessage, "success");
    } catch (error) {
      console.error("Failed to save workflow:", error);

      showNotification(
        "Unable to save changes. Please try again.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // RESET WORKFLOW
  const handleReset = () => {
    if (!window.confirm("Are you sure you want to reset the workflow design?")) {
      return;
    }

    setNodes(initialNodes);
    setEdges(initialEdges);
    setSelectedNodeId(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <p className="text-gray-400">Loading workflow...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* SUCCESS / ERROR TOAST */}
      {notification && (
        <div
          className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border backdrop-blur-md animate-in slide-in-from-right duration-300 ${
            notification.type === "success"
              ? "bg-green-950/95 border-green-500/40 text-green-300"
              : "bg-red-950/95 border-red-500/40 text-red-300"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle size={23} className="text-green-400 shrink-0" />
          ) : (
            <AlertCircle size={23} className="text-red-400 shrink-0" />
          )}

          <div>
            <p className="font-semibold text-sm">
              {notification.type === "success" ? "Success!" : "Something went wrong"}
            </p>
            <p className="text-xs mt-1 opacity-90">
              {notification.message}
            </p>
          </div>

          <button
            onClick={() => setNotification(null)}
            className="ml-3 opacity-70 hover:opacity-100"
            title="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <button
            onClick={() => navigate("/workflows")}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-4"
          >
            <ArrowLeft size={17} />
            Back to Workflows
          </button>

          <h1 className="text-2xl font-bold">Visual Workflow Builder</h1>

          <p className="text-gray-400 text-sm mt-2">{workflowName}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-green-500/10 text-green-400 px-4 py-2 rounded-lg text-sm">
            {nodes.length} Nodes
          </span>

          <span className="bg-purple-500/10 text-purple-400 px-4 py-2 rounded-lg text-sm">
            {edges.length} Connections
          </span>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 bg-[#18181b] border border-white/10 hover:bg-white/10 px-4 py-2 rounded-lg"
          >
            <RefreshCw size={16} />
            Reset
          </button>

          <button
            onClick={() => handleSave("Workflow design saved successfully!")}
            disabled={saving || loading || !id}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-5 py-2 rounded-lg"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Workflow"}
          </button>
        </div>
      </div>

      {/* TRIGGER SETTINGS */}
      {selectedNode?.type === "trigger" && (
        <div className="bg-[#111113] border-2 border-green-500 rounded-xl p-6 space-y-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-green-500/10 p-3 rounded-lg">
                <Zap className="text-green-400" size={22} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Trigger Settings
                </h2>
                <p className="text-sm text-gray-400">
                  Configure when this workflow should start.
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedNodeId(null)}
              className="text-gray-400 hover:text-white"
              title="Close settings"
            >
              <X size={20} />
            </button>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Trigger Type
            </label>

            <select
              value={selectedNode.data.triggerType || "Manual"}
              onChange={(event) =>
                updateTrigger("triggerType", event.target.value)
              }
              className="w-full bg-[#18181b] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-green-500"
            >
              <option value="Manual">Manual Trigger</option>
              <option value="New Ticket Received">New Ticket Received</option>
              <option value="New User Registered">New User Registered</option>
              <option value="New Order Placed">New Order Placed</option>
              <option value="Scheduled">Scheduled Trigger</option>
              <option value="Webhook">Webhook Trigger</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Event Name
            </label>

            <input
              type="text"
              value={selectedNode.data.label || ""}
              onChange={(event) =>
                updateTrigger("label", event.target.value)
              }
              placeholder="Enter trigger event name"
              className="w-full bg-[#18181b] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Event Description
            </label>

            <textarea
              rows={3}
              value={selectedNode.data.description || ""}
              onChange={(event) =>
                updateTrigger("description", event.target.value)
              }
              placeholder="Describe when this trigger should start the workflow..."
              className="w-full bg-[#18181b] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-green-500 resize-none"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
            <Settings size={16} />
            Configuration is stored with the workflow. Actual event detection and automatic execution will be implemented later.
          </div>

          <button
            onClick={() =>
              handleSave("Trigger configuration saved successfully!")
            }
            disabled={saving || !id}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 px-5 py-3 rounded-lg text-white transition-colors"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Trigger Configuration"}
          </button>
        </div>
      )}

      {/* ADD NODE TOOLBAR */}
      <div className="bg-[#111113] border border-white/10 rounded-xl p-4">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">
          Add Nodes
        </h2>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => addNode("trigger")}
            className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500/20 px-4 py-3 rounded-lg"
          >
            <Zap size={18} />
            Add Trigger
          </button>

          <button
            onClick={() => addNode("condition")}
            className="flex items-center gap-2 bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/20 px-4 py-3 rounded-lg"
          >
            <GitBranch size={18} />
            Add Condition
          </button>

          <button
            onClick={() => addNode("action")}
            className="flex items-center gap-2 bg-purple-500/10 text-purple-400 border border-purple-500/30 hover:bg-purple-500/20 px-4 py-3 rounded-lg"
          >
            <Settings size={18} />
            Add Action
          </button>
        </div>
      </div>

      {/* WORKFLOW CANVAS */}
      <div
        className="bg-[#111113] border border-white/10 rounded-xl overflow-hidden"
        style={{ height: "650px" }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(event, node) => {
            if (node.type === "trigger") {
              setSelectedNodeId(node.id);
            } else {
              setSelectedNodeId(null);
            }
          }}
          onPaneClick={() => setSelectedNodeId(null)}
          connectionLineStyle={{
            stroke: "#a78bfa",
            strokeWidth: 2,
          }}
          defaultEdgeOptions={{
            type: "smoothstep",
            animated: true,
            style: {
              stroke: "#a78bfa",
              strokeWidth: 2,
            },
          }}
          fitView
          forceColorMode="dark"
        >
          <Background color="#444" gap={20} />
          <Controls />

          <MiniMap
            nodeColor={(node) => {
              if (node.type === "trigger") return "#22c55e";
              if (node.type === "condition") return "#eab308";
              return "#a78bfa";
            }}
          />
        </ReactFlow>
      </div>

      <p className="text-gray-500 text-sm">
        Drag from a colored handle to another node's handle to create a
        connection. Condition nodes have separate green YES and red NO
        outputs. Click a Trigger node to configure it.
      </p>
    </div>
  );
}

export default WorkflowBuilder;
