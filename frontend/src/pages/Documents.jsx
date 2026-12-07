
import { useState } from "react";
import {
  Upload,
  FileText,
  File,
  Search,
  Trash2,
  Download,
  Sparkles,
  Clock,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

function Documents() {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: "Customer Support Guide.pdf",
      size: "2.4 MB",
      type: "PDF",
      status: "Processed",
      date: "Today",
    },
    {
      id: 2,
      name: "Company Policies.docx",
      size: "1.2 MB",
      type: "DOCX",
      status: "Processed",
      date: "Yesterday",
    },
    {
      id: 3,
      name: "Product Documentation.pdf",
      size: "3.8 MB",
      type: "PDF",
      status: "Processing",
      date: "Yesterday",
    },
  ]);

  const [search, setSearch] = useState("");

  const handleUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const newDocuments = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      type: file.name.split(".").pop().toUpperCase(),
      status: "Pending",
      date: "Just now",
    }));

    setDocuments((previous) => [...newDocuments, ...previous]);
    event.target.value = "";
  };

  const deleteDocument = (id) => {
    setDocuments((previous) =>
      previous.filter((document) => document.id !== id)
    );
  };

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Documents</h1>
          <p className="text-gray-400 text-sm mt-2">
            Upload, manage and analyze your documents using AI.
          </p>
        </div>

        <label className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg font-medium cursor-pointer">
          <Upload size={18} />
          Upload Document
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        <DocumentStat
          title="Total Documents"
          value={documents.length}
          icon={<FileText />}
        />

        <DocumentStat
          title="Processed"
          value={documents.filter((doc) => doc.status === "Processed").length}
          icon={<CheckCircle2 />}
        />

        <DocumentStat
          title="Processing / Pending"
          value={documents.filter(
            (doc) => doc.status !== "Processed"
          ).length}
          icon={<Clock />}
        />

      </section>

      {/* Upload Area */}
      <section className="bg-[#111113] border border-dashed border-purple-500/40 rounded-xl p-10 text-center">
        <div className="w-14 h-14 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center mx-auto">
          <Upload size={27} />
        </div>

        <h2 className="text-lg font-semibold mt-5">
          Upload your documents
        </h2>

        <p className="text-gray-500 text-sm mt-2">
          Select PDF, DOCX or TXT files to add them to your workspace.
        </p>

        <label className="inline-flex items-center gap-2 mt-5 text-purple-400 hover:text-purple-300 font-medium cursor-pointer">
          Browse Files
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </section>

      {/* Document List */}
      <section className="bg-[#111113] border border-white/10 rounded-xl">

        <div className="p-5 border-b border-white/10 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h2 className="font-semibold text-lg">Uploaded Documents</h2>
            <p className="text-gray-500 text-sm mt-1">
              Manage your document library.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#18181b] border border-white/10 rounded-lg px-3">
            <Search size={17} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="bg-transparent outline-none py-2 text-sm w-40"
            />
          </div>
        </div>

        <div className="divide-y divide-white/5">

          {filteredDocuments.map((document) => (
            <div
              key={document.id}
              className="p-5 flex flex-wrap justify-between items-center gap-4 hover:bg-white/[0.02]"
            >
              <div className="flex items-center gap-4">
                <div className="bg-purple-500/10 text-purple-400 p-3 rounded-lg">
                  <File size={23} />
                </div>

                <div>
                  <h3 className="text-sm font-medium">
                    {document.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {document.size} · {document.type} · {document.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`text-xs px-3 py-1 rounded-full ${
                  document.status === "Processed"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-yellow-500/10 text-yellow-400"
                }`}>
                  {document.status}
                </span>

                <button
                  onClick={() => deleteDocument(document.id)}
                  className="text-gray-500 hover:text-red-400"
                  title="Delete document"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {filteredDocuments.length === 0 && (
            <p className="text-center text-gray-500 p-8">
              No documents found.
            </p>
          )}

        </div>
      </section>

      {/* AI Document Assistant */}
      <section className="bg-[#111113] border border-purple-500/20 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <div className="bg-purple-500/10 text-purple-400 p-3 rounded-lg">
            <Sparkles size={22} />
          </div>

          <div>
            <h2 className="font-semibold">AI Document Assistant</h2>
            <p className="text-gray-500 text-sm mt-1">
              Ask questions about your uploaded documents.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Ask something about your documents..."
            disabled
            className="flex-1 min-w-0 bg-[#18181b] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none"
          />

          <button
            disabled
            className="bg-purple-600/50 text-white/60 px-5 py-3 rounded-lg cursor-not-allowed"
          >
            Ask AI
          </button>
        </div>

        <p className="text-xs text-yellow-500 mt-3">
          AI document question-answering will be connected in a future step.
        </p>
      </section>

    </div>
  );
}

function DocumentStat({ title, value, icon }) {
  return (
    <div className="bg-[#111113] border border-white/10 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className="text-purple-400">{icon}</span>
      </div>
      <h2 className="text-3xl font-bold mt-4">{value}</h2>
    </div>
  );
}

export default Documents;
