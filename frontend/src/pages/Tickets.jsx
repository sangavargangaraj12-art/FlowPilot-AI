
import { useState } from "react";
import {
  Search,
  Plus,
  Ticket,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Sparkles,
} from "lucide-react";

function Tickets() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const tickets = [
    {
      id: "TKT-1001",
      customer: "John Smith",
      subject: "Unable to access my account",
      category: "Account Access",
      priority: "High",
      status: "Open",
      time: "10 minutes ago",
    },
    {
      id: "TKT-1002",
      customer: "Sarah Johnson",
      subject: "Payment was deducted twice",
      category: "Billing",
      priority: "High",
      status: "In Progress",
      time: "25 minutes ago",
    },
    {
      id: "TKT-1003",
      customer: "Michael Brown",
      subject: "How can I update my profile?",
      category: "General Inquiry",
      priority: "Low",
      status: "Resolved",
      time: "1 hour ago",
    },
    {
      id: "TKT-1004",
      customer: "Emily Davis",
      subject: "Application is running slowly",
      category: "Technical Issue",
      priority: "Medium",
      status: "Open",
      time: "2 hours ago",
    },
    {
      id: "TKT-1005",
      customer: "David Wilson",
      subject: "Request for subscription refund",
      category: "Refund",
      priority: "Medium",
      status: "In Progress",
      time: "3 hours ago",
    },
  ];

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.id.toLowerCase().includes(search.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(search.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || ticket.status === filter;

    return matchesSearch && matchesFilter;
  });

  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">AI Support Tickets</h1>
          <p className="text-gray-400 text-sm mt-2">
            Manage customer support tickets with intelligent AI classification.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg font-medium">
          <Plus size={18} />
          Create Ticket
        </button>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <TicketStat
          title="Open Tickets"
          value={openCount}
          icon={<AlertCircle size={20} />}
          color="text-yellow-400"
        />

        <TicketStat
          title="In Progress"
          value={progressCount}
          icon={<Clock size={20} />}
          color="text-blue-400"
        />

        <TicketStat
          title="Resolved Tickets"
          value={resolvedCount}
          icon={<CheckCircle2 size={20} />}
          color="text-green-400"
        />
      </section>

      {/* Ticket Table */}
      <section className="bg-[#111113] border border-white/10 rounded-xl">

        <div className="p-5 border-b border-white/10 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h2 className="font-semibold text-lg">All Tickets</h2>
            <p className="text-gray-500 text-sm mt-1">
              {filteredTickets.length} tickets found
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-[#18181b] border border-white/10 rounded-lg px-3">
              <Search size={17} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search tickets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none py-2 text-sm w-40"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-[#18181b] border border-white/10 rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option value="All">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Ticket List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[750px]">

            <thead className="text-gray-500 text-xs uppercase border-b border-white/10">
              <tr>
                <th className="p-5">Ticket</th>
                <th className="p-5">Customer</th>
                <th className="p-5">Category</th>
                <th className="p-5">Priority</th>
                <th className="p-5">Status</th>
                <th className="p-5">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-white/[0.02]">

                  <td className="p-5">
                    <p className="font-medium text-sm">{ticket.id}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      {ticket.time}
                    </p>
                  </td>

                  <td className="p-5">
                    <p className="text-sm font-medium">{ticket.customer}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      {ticket.subject}
                    </p>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Sparkles size={15} className="text-purple-400" />
                      {ticket.category}
                    </div>
                  </td>

                  <td className="p-5">
                    <PriorityBadge priority={ticket.priority} />
                  </td>

                  <td className="p-5">
                    <StatusBadge status={ticket.status} />
                  </td>

                  <td className="p-5">
                    <button className="text-gray-400 hover:text-white">
                      <MoreVertical size={19} />
                    </button>
                  </td>

                </tr>
              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>
    </div>
  );
}

function TicketStat({ title, value, icon, color }) {
  return (
    <div className="bg-[#111113] border border-white/10 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className={color}>{icon}</span>
      </div>
      <h2 className="text-3xl font-bold mt-4">{value}</h2>
    </div>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-red-500/10 text-red-400",
    Medium: "bg-yellow-500/10 text-yellow-400",
    Low: "bg-green-500/10 text-green-400",
  };

  return (
    <span className={`text-xs px-3 py-1 rounded-full ${styles[priority]}`}>
      {priority}
    </span>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Open: "bg-yellow-500/10 text-yellow-400",
    "In Progress": "bg-blue-500/10 text-blue-400",
    Resolved: "bg-green-500/10 text-green-400",
  };

  return (
    <span className={`text-xs px-3 py-1 rounded-full ${styles[status]}`}>
      {status}
    </span>
  );
}

export default Tickets;
