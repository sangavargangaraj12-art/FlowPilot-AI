
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import axios from "axios";

import Dashboard from "./pages/Dashboard";
import Workflows from "./pages/Workflows";
import WorkflowBuilder from "./pages/WorkflowBuilder";
import Tickets from "./pages/Tickets";
import Documents from "./pages/Documents";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";

import {
  LayoutDashboard,
  Workflow,
  GitBranch,
  Ticket,
  FileText,
  BarChart3,
  Settings,
  Bell,
  Search,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/profile";

function AppContent() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    workspaceName: "FlowPilot Workspace",
  });

  const fetchProfile = async () => {
    try {
      const response = await axios.get(API_URL);
      const savedProfile = response.data.profile;

      setProfile({
        name: savedProfile.name || "",
        email: savedProfile.email || "",
        workspaceName:
          savedProfile.workspaceName || "FlowPilot Workspace",
      });
    } catch (error) {
      console.error("Failed to load profile:", error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-lg ${
      isActive
        ? "bg-purple-600/20 text-purple-400"
        : "text-gray-400 hover:bg-white/5"
    }`;

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-[#111113] border-r border-white/10 p-6 hidden md:flex flex-col">

        <h1 className="text-2xl font-bold mb-10">
          FlowPilot<span className="text-purple-500"> AI</span>
        </h1>

        <p className="text-xs text-gray-500 uppercase mb-4">
          Workspace
        </p>

        <nav className="space-y-2">

          <NavLink to="/" end className={navClass}>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink to="/workflows" className={navClass}>
            <Workflow size={20} />
            Workflows
          </NavLink>

          <NavLink to="/workflow-builder" className={navClass}>
            <GitBranch size={20} />
            Workflow Builder
          </NavLink>

          <NavLink to="/tickets" className={navClass}>
            <Ticket size={20} />
            AI Tickets
          </NavLink>

          <NavLink to="/documents" className={navClass}>
            <FileText size={20} />
            Documents
          </NavLink>

          <NavLink to="/analytics" className={navClass}>
            <BarChart3 size={20} />
            Analytics
          </NavLink>

        </nav>

        <div className="mt-auto">

          <NavLink to="/settings" className={navClass}>
            <Settings size={20} />
            Settings
          </NavLink>

          <div className="border-t border-white/10 mt-5 pt-5">
            <p className="text-sm font-semibold truncate">
              {profile.workspaceName}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Free Plan
            </p>
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Top Navbar */}
        <header className="flex justify-between items-center mb-10">

          <div>
            <h2 className="text-2xl font-bold">
              FlowPilot AI
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Intelligent Workflow Automation Platform
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="p-3 rounded-lg bg-[#18181b] border border-white/10">
              <Search size={18} />
            </button>

            <button className="p-3 rounded-lg bg-[#18181b] border border-white/10">
              <Bell size={18} />
            </button>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold">
                  {profile.name || "Loading..."}
                </p>
                <p className="text-xs text-gray-500">
                  {profile.email}
                </p>
              </div>

              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold uppercase">
                {profile.name
                  ? profile.name.trim().charAt(0)
                  : "U"}
              </div>
            </div>

          </div>

        </header>

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/workflows" element={<Workflows />} />

          <Route
            path="/workflow-builder/:id"
            element={<WorkflowBuilder />}
          />

          <Route
            path="/workflow-builder"
            element={<WorkflowBuilder />}
          />

          <Route path="/tickets" element={<Tickets />} />

          <Route path="/documents" element={<Documents />} />

          <Route path="/analytics" element={<Analytics />} />

          <Route
            path="/settings"
            element={<SettingsPage onProfileUpdated={fetchProfile} />}
          />
        </Routes>

      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
