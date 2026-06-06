// src/pages/teacher/Assignments.tsx

import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import { useDataStore } from "./DataStore";

const Assignments = () => {
  const { assignments, addAssignment, deleteAssignment, classes } = useDataStore();

  const [form, setForm] = useState({
    title: "",
    className: "",
    subject: "",
    description: "",
    deadline: "",
  });

  const handleAdd = () => {
    if (!form.title || !form.className || !form.subject || !form.deadline) return;
    addAssignment(form);
    setForm({ title: "", className: "", subject: "", description: "", deadline: "" });
  };

  return (
    <div className="p-4 md:p-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Assignments</h1>
          <p className="text-sm text-slate-500 mt-1">
            {assignments.length} assignment{assignments.length !== 1 ? "s" : ""} total ·{" "}
            {assignments.filter((a) => a.status === "Active").length} active
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-violet-600 text-white px-4 py-2 rounded-xl hover:bg-violet-700 transition text-sm"
        >
          <FaPlus size={12} /> Add Assignment
        </button>
      </div>

      {/* Form */}
      <div className="bg-white p-4 md:p-5 rounded-xl shadow-sm border space-y-4">
        <p className="text-sm font-semibold text-slate-700">New Assignment</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Assignment Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border border-slate-200 p-2.5 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-violet-300"
          />

          {/* Class dropdown — pulls from dataStore */}
          <select
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            className="border border-slate-200 p-2.5 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-violet-300 text-slate-600"
          >
            <option value="">Select Class</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.className}>
                {cls.className}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="border border-slate-200 p-2.5 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-violet-300"
          />

          <input
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className="border border-slate-200 p-2.5 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-violet-300"
          />
        </div>

        <textarea
          placeholder="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border border-slate-200 p-2.5 rounded-lg w-full h-20 text-sm outline-none focus:ring-2 focus:ring-violet-300 resize-none"
        />
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-4">
        {assignments.length === 0 ? (
          <div className="text-center text-slate-400 py-12 bg-white rounded-xl border">
            <p className="text-4xl mb-3">📋</p>
            <p className="font-medium">No assignments created yet</p>
            <p className="text-sm mt-1">Fill in the form above and click Add Assignment</p>
          </div>
        ) : (
          assignments.map((a) => (
            <div
              key={a.id}
              className="bg-white p-4 md:p-5 rounded-xl shadow-sm border flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1 flex-1">
                <h2 className="font-semibold text-slate-800">{a.title}</h2>
                <p className="text-sm text-slate-500">{a.className} · {a.subject}</p>
                <p className="text-xs text-slate-400">Deadline: {a.deadline}</p>
                {a.description && (
                  <p className="text-sm text-slate-600">{a.description}</p>
                )}
              </div>

              <span className="px-3 py-1 text-xs rounded-full bg-violet-100 text-violet-700 w-fit font-medium">
                {a.status}
              </span>

              <button
                onClick={() => deleteAssignment(a.id)}
                className="text-red-400 hover:text-red-600 transition"
                title="Delete assignment"
              >
                <FaTrash size={14} />
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Assignments;