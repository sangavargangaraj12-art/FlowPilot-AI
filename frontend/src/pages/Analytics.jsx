
import {
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  BarChart3,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

function Analytics() {
  const weeklyData = [
    { day: "Mon", executions: 120, successful: 105 },
    { day: "Tue", executions: 180, successful: 160 },
    { day: "Wed", executions: 150, successful: 138 },
    { day: "Thu", executions: 220, successful: 198 },
    { day: "Fri", executions: 190, successful: 175 },
    { day: "Sat", executions: 260, successful: 240 },
    { day: "Sun", executions: 210, successful: 195 },
  ];

  const workflowData = [
    { name: "Customer Support", runs: 450 },
    { name: "Email Automation", runs: 320 },
    { name: "Document Processing", runs: 280 },
    { name: "Notifications", runs: 190 },
  ];

  const activities = [
    {
      name: "Customer Support Automation",
      status: "Success",
      time: "2 minutes ago",
      duration: "1.2 sec",
    },
    {
      name: "Email Notification System",
      status: "Success",
      time: "10 minutes ago",
      duration: "0.8 sec",
    },
    {
      name: "Document Processing",
      status: "Failed",
      time: "25 minutes ago",
      duration: "3.5 sec",
    },
    {
      name: "Customer Support Automation",
      status: "Success",
      time: "40 minutes ago",
      duration: "1.1 sec",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-400 text-sm mt-2">
          Track automation performance and workflow execution metrics.
        </p>
      </div>

      {/* Overview Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <AnalyticsCard
          title="Total Executions"
          value="1,284"
          change="+18.5% this week"
          icon={<Activity />}
          color="text-purple-400"
        />

        <AnalyticsCard
          title="Successful Tasks"
          value="1,190"
          change="+12.8% this week"
          icon={<CheckCircle2 />}
          color="text-green-400"
        />

        <AnalyticsCard
          title="Failed Tasks"
          value="94"
          change="Requires attention"
          icon={<XCircle />}
          color="text-red-400"
        />

        <AnalyticsCard
          title="Success Rate"
          value="92.7%"
          change="+4.2% this week"
          icon={<TrendingUp />}
          color="text-blue-400"
        />

      </section>

      {/* Execution Chart */}
      <section className="bg-[#111113] border border-white/10 rounded-xl p-6">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-semibold text-lg">
              Workflow Executions
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Weekly automation execution activity.
            </p>
          </div>

          <BarChart3 className="text-purple-400" />
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="executionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333ea" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />

              <XAxis dataKey="day" stroke="#71717a" />
              <YAxis stroke="#71717a" />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #3f3f46",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Area
                type="monotone"
                dataKey="executions"
                stroke="#a855f7"
                fill="url(#executionGradient)"
                strokeWidth={3}
              />

              <Area
                type="monotone"
                dataKey="successful"
                stroke="#22c55e"
                fill="transparent"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex gap-6 mt-4 text-xs text-gray-400">
          <span>
            <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Total Executions
          </span>

          <span>
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Successful
          </span>
        </div>

      </section>

      {/* Workflow Performance */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#111113] border border-white/10 rounded-xl p-6">
          <h2 className="font-semibold text-lg">
            Workflow Performance
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-6">
            Executions by workflow.
          </p>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workflowData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis type="number" stroke="#71717a" />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={125}
                  stroke="#a1a1aa"
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #3f3f46",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar
                  dataKey="runs"
                  fill="#9333ea"
                  radius={[0, 5, 5, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="bg-[#111113] border border-white/10 rounded-xl p-6">
          <h2 className="font-semibold text-lg">
            Performance Summary
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-6">
            Overall automation health.
          </p>

          <div className="space-y-7">

            <PerformanceBar
              title="Successful Executions"
              value="92.7%"
              width="92.7%"
              color="bg-green-500"
            />

            <PerformanceBar
              title="Failed Executions"
              value="7.3%"
              width="7.3%"
              color="bg-red-500"
            />

            <PerformanceBar
              title="Average Completion"
              value="85%"
              width="85%"
              color="bg-purple-500"
            />

          </div>

          <div className="border-t border-white/10 mt-8 pt-6 flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Average Execution Time</p>
              <h3 className="text-2xl font-bold mt-2">1.8 sec</h3>
            </div>

            <Clock className="text-purple-400" size={25} />
          </div>

        </div>

      </section>

      {/* Recent Executions */}
      <section className="bg-[#111113] border border-white/10 rounded-xl">

        <div className="p-5 border-b border-white/10">
          <h2 className="font-semibold text-lg">
            Recent Executions
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Latest workflow execution history.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">

            <thead className="text-gray-500 text-xs uppercase border-b border-white/10">
              <tr>
                <th className="p-5">Workflow</th>
                <th className="p-5">Status</th>
                <th className="p-5">Duration</th>
                <th className="p-5">Time</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {activities.map((activity, index) => (
                <tr key={index} className="hover:bg-white/[0.02]">

                  <td className="p-5 text-sm font-medium">
                    {activity.name}
                  </td>

                  <td className="p-5">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      activity.status === "Success"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {activity.status}
                    </span>
                  </td>

                  <td className="p-5 text-sm text-gray-400">
                    {activity.duration}
                  </td>

                  <td className="p-5 text-sm text-gray-500">
                    {activity.time}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </section>

    </div>
  );
}

function AnalyticsCard({ title, value, change, icon, color }) {
  return (
    <div className="bg-[#111113] border border-white/10 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className={color}>{icon}</span>
      </div>

      <h2 className="text-3xl font-bold mt-4">{value}</h2>
      <p className="text-xs text-gray-500 mt-3">{change}</p>
    </div>
  );
}

function PerformanceBar({ title, value, width, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-3">
        <span className="text-gray-300">{title}</span>
        <span className="text-gray-400">{value}</span>
      </div>

      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full`}
          style={{ width }}
        ></div>
      </div>
    </div>
  );
}

export default Analytics;
