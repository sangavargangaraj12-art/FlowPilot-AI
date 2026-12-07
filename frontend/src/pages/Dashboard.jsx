
import {
  Workflow,
  Zap,
  CheckCircle2,
  Clock,
  Activity,
  Plus,
} from "lucide-react";

function Dashboard() {
  return (
    <div>
      {/* Welcome Section */}
      <section className="mb-8 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            Overview
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Monitor your workflow automation performance.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg font-medium">
          <Plus size={18} />
          Create Workflow
        </button>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Workflows"
          value="24"
          change="+12% this month"
          icon={<Workflow />}
        />

        <StatCard
          title="Active Automations"
          value="18"
          change="+8% this month"
          icon={<Zap />}
        />

        <StatCard
          title="Tasks Completed"
          value="1,284"
          change="+24% this month"
          icon={<CheckCircle2 />}
        />

        <StatCard
          title="Pending Tasks"
          value="12"
          change="Requires attention"
          icon={<Clock />}
        />
      </section>

      {/* Activity Section */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-8">

        <div className="xl:col-span-2 bg-[#111113] border border-white/10 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg">
              Recent Activity
            </h3>
            <Activity className="text-purple-400" />
          </div>

          <div className="space-y-6">
            <ActivityItem
              title="Customer support workflow completed"
              time="2 minutes ago"
              status="Completed"
            />

            <ActivityItem
              title="New support ticket classified by AI"
              time="15 minutes ago"
              status="Completed"
            />

            <ActivityItem
              title="Document processing started"
              time="30 minutes ago"
              status="Running"
            />

            <ActivityItem
              title="Email notification automation executed"
              time="1 hour ago"
              status="Completed"
            />
          </div>
        </div>

        {/* System Status */}
        <div className="bg-[#111113] border border-white/10 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-6">
            System Status
          </h3>

          <div className="flex items-center gap-3 mb-5">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-gray-300 text-sm">Backend API</span>
            <span className="ml-auto text-green-400 text-xs">Online</span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-gray-300 text-sm">Database</span>
            <span className="ml-auto text-green-400 text-xs">Connected</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="text-gray-300 text-sm">AI Service</span>
            <span className="ml-auto text-yellow-400 text-xs">
              Setup Pending
            </span>
          </div>
        </div>

      </section>
    </div>
  );
}

function StatCard({ title, value, change, icon }) {
  return (
    <div className="bg-[#111113] border border-white/10 rounded-xl p-6 hover:border-purple-500/40 transition">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className="text-purple-400">{icon}</span>
      </div>

      <h2 className="text-3xl font-bold mt-5">{value}</h2>

      <p className="text-xs text-gray-500 mt-3">{change}</p>
    </div>
  );
}

function ActivityItem({ title, time, status }) {
  return (
    <div className="flex justify-between items-center gap-4 border-b border-white/5 pb-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>

      <span className={`text-xs px-3 py-1 rounded-full ${
        status === "Completed"
          ? "bg-green-500/10 text-green-400"
          : "bg-yellow-500/10 text-yellow-400"
      }`}>
        {status}
      </span>
    </div>
  );
}

export default Dashboard;
