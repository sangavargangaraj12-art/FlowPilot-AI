
import { useState, useEffect } from "react";
import axios from "axios";
import {
  User,
  Building2,
  Bell,
  BrainCircuit,
  Shield,
  Save,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/profile";

function SettingsPage({ onProfileUpdated })  {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [workspace, setWorkspace] = useState({
    name: "",
    description: "",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    workflow: true,
    tickets: true,
    failures: true,
  });

  const [aiSettings, setAiSettings] = useState({
    autoClassification: true,
    sentimentAnalysis: true,
    responseSuggestions: true,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load profile from MongoDB
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(API_URL);
        const savedProfile = response.data.profile;

        setProfile({
          name: savedProfile.name || "",
          email: savedProfile.email || "",
        });

        setWorkspace({
          name: savedProfile.workspaceName || "",
          description: savedProfile.workspaceDescription || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const updateNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const updateAI = (key) => {
    setAiSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  // Save profile to MongoDB
  const handleSave = async () => {
    if (!profile.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.put(API_URL, {
        name: profile.name,
        email: profile.email,
        workspaceName: workspace.name,
        workspaceDescription: workspace.description,
      });

      const savedProfile = response.data.profile;

      setProfile({
        name: savedProfile.name,
        email: savedProfile.email,
      });

      setWorkspace({
        name: savedProfile.workspaceName,
        description: savedProfile.workspaceDescription,
      });

setMessage("Profile saved successfully!");

if (onProfileUpdated) {
  await onProfileUpdated();
}    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-gray-400 p-6">
        Loading your settings...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-gray-400 text-sm mt-2">
            Manage your account, workspace and AI preferences.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-5 py-3 rounded-lg font-medium"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {message && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Profile Settings */}
      <SettingsSection
        icon={<User />}
        title="Profile Settings"
        description="Manage your personal account information."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <FormField label="Full Name">
            <input
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
              className="settings-input"
            />
          </FormField>

          <FormField label="Email Address">
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              className="settings-input"
            />
          </FormField>

        </div>
      </SettingsSection>

      {/* Workspace Settings */}
      <SettingsSection
        icon={<Building2 />}
        title="Workspace Settings"
        description="Configure your FlowPilot workspace."
      >
        <div className="space-y-5">

          <FormField label="Workspace Name">
            <input
              value={workspace.name}
              onChange={(e) =>
                setWorkspace({ ...workspace, name: e.target.value })
              }
              className="settings-input"
            />
          </FormField>

          <FormField label="Workspace Description">
            <textarea
              value={workspace.description}
              onChange={(e) =>
                setWorkspace({ ...workspace, description: e.target.value })
              }
              rows={3}
              className="settings-input resize-none"
            />
          </FormField>

        </div>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection
        icon={<Bell />}
        title="Notification Settings"
        description="Choose which notifications you want to receive."
      >
        <div className="space-y-5">

          <Toggle
            title="Email Notifications"
            description="Receive important updates through email."
            checked={notifications.email}
            onChange={() => updateNotification("email")}
          />

          <Toggle
            title="Workflow Notifications"
            description="Get notified when workflows are executed."
            checked={notifications.workflow}
            onChange={() => updateNotification("workflow")}
          />

          <Toggle
            title="Ticket Notifications"
            description="Receive updates about customer support tickets."
            checked={notifications.tickets}
            onChange={() => updateNotification("tickets")}
          />

          <Toggle
            title="Failure Alerts"
            description="Get notified when an automation fails."
            checked={notifications.failures}
            onChange={() => updateNotification("failures")}
          />

        </div>
      </SettingsSection>

      {/* AI Settings */}
      <SettingsSection
        icon={<BrainCircuit />}
        title="AI Configuration"
        description="Control intelligent automation features."
      >
        <div className="space-y-5">

          <Toggle
            title="Automatic Ticket Classification"
            description="Allow AI to automatically categorize support tickets."
            checked={aiSettings.autoClassification}
            onChange={() => updateAI("autoClassification")}
          />

          <Toggle
            title="Sentiment Analysis"
            description="Analyze customer sentiment and identify priority."
            checked={aiSettings.sentimentAnalysis}
            onChange={() => updateAI("sentimentAnalysis")}
          />

          <Toggle
            title="AI Response Suggestions"
            description="Generate suggested replies for customer support."
            checked={aiSettings.responseSuggestions}
            onChange={() => updateAI("responseSuggestions")}
          />

        </div>
      </SettingsSection>

      {/* Security */}
      <SettingsSection
        icon={<Shield />}
        title="Security"
        description="Protect your FlowPilot account."
      >
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h3 className="font-medium text-sm">Password Management</h3>
            <p className="text-gray-500 text-xs mt-1">
              Password update functionality will be connected to authentication.
            </p>
          </div>

          <button
            disabled
            className="bg-white/5 text-gray-500 px-4 py-2 rounded-lg text-sm cursor-not-allowed"
          >
            Change Password
          </button>
        </div>
      </SettingsSection>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-6 py-3 rounded-lg font-medium"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

    </div>
  );
}

function SettingsSection({ icon, title, description, children }) {
  return (
    <section className="bg-[#111113] border border-white/10 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-500/10 text-purple-400 p-3 rounded-lg">
          {icon}
        </div>

        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="text-gray-500 text-xs mt-1">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function FormField({ label, children }) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-400">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ title, description, checked, onChange }) {
  return (
    <div className="flex justify-between items-center gap-4">
      <div>
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`w-12 h-6 rounded-full p-1 transition ${
          checked ? "bg-purple-600" : "bg-gray-700"
        }`}
      >
        <span
          className={`block w-4 h-4 bg-white rounded-full transition ${
            checked ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsPage;
