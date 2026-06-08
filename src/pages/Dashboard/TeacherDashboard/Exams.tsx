import { useState, useEffect } from "react";
import {
  ChevronRight, Save, BookOpen, Trophy, TrendingUp, Users,
  CheckCircle2, AlertCircle, Edit3, BarChart2, Award, Clock,
  ChevronDown, FileText, Star, Percent, Hash
} from "lucide-react";

// ─── Shared Data (mirrors TeacherAttendance.tsx) ──────────────────────────────

const CLASSES = [
  { id: 1, subject: "Data Structures",      batch: "BCA 3rd Sem",  room: "Room B1-205", time: "08:00 AM" },
  { id: 2, subject: "DBMS",                 batch: "CSIT 3rd Sem", room: "Room A2-101", time: "10:00 AM" },
  { id: 3, subject: "Algorithms",           batch: "BIT 5th Sem",  room: "Room C3-302", time: "01:00 PM" },
  { id: 4, subject: "Advanced Programming", batch: "BCA 1st Sem",  room: "Lab-04",      time: "03:00 PM" },
];

const STUDENT_LIST = [
  { id: 1014, name: "Aarav Sharma",   roll: "BCA-301", batch: "BCA 3rd Sem" },
  { id: 1022, name: "Anjali KC",      roll: "BCA-306", batch: "BCA 3rd Sem" },
  { id: 1053, name: "Bikash Gurung",  roll: "BIT-301", batch: "BIT 5th Sem" },
  { id: 1094, name: "Dinesh Thapa",   roll: "CST-307", batch: "CSIT 3rd Sem" },
  { id: 1102, name: "Kiran Shrestha", roll: "BCA-102", batch: "BCA 1st Sem" },
  { id: 1115, name: "Kiran Shoki",    roll: "BCA-109", batch: "BCA 1st Sem" },
  { id: 1125, name: "Manisha Rai",    roll: "BCA-308", batch: "BCA 3rd Sem" },
  { id: 1141, name: "Niranjan Thapa", roll: "BCA-101", batch: "BCA 1st Sem" },
  { id: 1168, name: "Priya Tamang",   roll: "CST-301", batch: "CSIT 3rd Sem" },
  { id: 1189, name: "Raju Shrestha",  roll: "BCA-305", batch: "BCA 3rd Sem" },
  { id: 1201, name: "Ritu Karki",     roll: "CST-310", batch: "CSIT 3rd Sem" },
  { id: 1224, name: "Sita Adhikari",  roll: "BCA-304", batch: "BCA 3rd Sem" },
  { id: 1259, name: "Suraj Basnet",   roll: "BIT-309", batch: "BIT 5th Sem" },
];

const EXAMS = [
  { id: "unit1",  label: "Unit Test I",    fullMark: 20,  passmark: 8,   date: "2026-03-10", type: "unit",  weight: 10 },
  { id: "unit2",  label: "Unit Test II",   fullMark: 20,  passmark: 8,   date: "2026-04-15", type: "unit",  weight: 10 },
  { id: "mid",    label: "Mid-Term",       fullMark: 40,  passmark: 16,  date: "2026-05-05", type: "mid",   weight: 20 },
  { id: "final",  label: "Final Board",    fullMark: 100, passmark: 40,  date: "2026-07-20", type: "final", weight: 60 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const gradeInfo = (score, full) => {
  const pct = (score / full) * 100;
  if (pct >= 90) return { grade: "A+", color: "text-violet-600", bg: "bg-violet-50 border-violet-200" };
  if (pct >= 80) return { grade: "A",  color: "text-blue-600",   bg: "bg-blue-50 border-blue-200" };
  if (pct >= 70) return { grade: "B+", color: "text-cyan-600",   bg: "bg-cyan-50 border-cyan-200" };
  if (pct >= 60) return { grade: "B",  color: "text-teal-600",   bg: "bg-teal-50 border-teal-200" };
  if (pct >= 50) return { grade: "C+", color: "text-amber-600",  bg: "bg-amber-50 border-amber-200" };
  if (pct >= 40) return { grade: "C",  color: "text-orange-600", bg: "bg-orange-50 border-orange-200" };
  return              { grade: "F",  color: "text-red-600",    bg: "bg-red-50 border-red-200" };
};

const getAttendancePct = (studentId, classId) => {
  // Pull from localStorage attendance keys written by TeacherAttendance
  let present = 0, total = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(`attendance_${classId}_`)) {
      try {
        const data = JSON.parse(localStorage.getItem(key));
        if (data[studentId] !== undefined) {
          total++;
          if (data[studentId] === "Present") present++;
        }
      } catch (_) {}
    }
  }
  return total === 0 ? null : Math.round((present / total) * 100);
};

const STORAGE_KEY = (classId, examId) => `exam_marks_${classId}_${examId}`;
const PUBLISHED_KEY = (classId, examId) => `exam_published_${classId}_${examId}`;

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatPill = ({ icon: Icon, label, value, color }) => (
  <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-[11px] font-bold ${color}`}>
    <Icon size={12} />
    <span className="text-slate-500 font-semibold">{label}:</span>
    <span>{value}</span>
  </div>
);

const ExamTypeBadge = ({ type }) => {
  const styles = {
    unit:  "bg-sky-50 text-sky-700 border-sky-200",
    mid:   "bg-amber-50 text-amber-700 border-amber-200",
    final: "bg-violet-50 text-violet-700 border-violet-200",
  };
  const labels = { unit: "Unit", mid: "Mid-Term", final: "Board" };
  return (
    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${styles[type]}`}>
      {labels[type]}
    </span>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const ExamsAndMarks = () => {
  const [selectedClass,  setSelectedClass]  = useState(CLASSES[0]);
  const [selectedExam,   setSelectedExam]   = useState(EXAMS[0]);
  const [activeTab,      setActiveTab]      = useState("entry");   // "entry" | "report"
  const [marks,          setMarks]          = useState({});
  const [published,      setPublished]      = useState({});
  const [savedFlash,     setSavedFlash]     = useState(false);
  const [editingId,      setEditingId]      = useState(null);

  const students = STUDENT_LIST
    .filter(s => s.batch === selectedClass.batch)
    .sort((a, b) => a.name.localeCompare(b.name));

  // Load/save marks from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY(selectedClass.id, selectedExam.id));
    setMarks(raw ? JSON.parse(raw) : {});
    const pub = localStorage.getItem(PUBLISHED_KEY(selectedClass.id, selectedExam.id));
    setPublished(pub ? JSON.parse(pub) : {});
  }, [selectedClass, selectedExam]);

  const handleMark = (studentId, val) => {
    const clamped = Math.min(selectedExam.fullMark, Math.max(0, Number(val)));
    setMarks(prev => ({ ...prev, [studentId]: isNaN(clamped) ? "" : clamped }));
  };

  const saveMarks = () => {
    localStorage.setItem(STORAGE_KEY(selectedClass.id, selectedExam.id), JSON.stringify(marks));
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const togglePublish = (studentId) => {
    const updated = { ...published, [studentId]: !published[studentId] };
    setPublished(updated);
    localStorage.setItem(PUBLISHED_KEY(selectedClass.id, selectedExam.id), JSON.stringify(updated));
  };

  const publishAll = () => {
    const updated = {};
    students.forEach(s => { updated[s.id] = true; });
    setPublished(updated);
    localStorage.setItem(PUBLISHED_KEY(selectedClass.id, selectedExam.id), JSON.stringify(updated));
  };

  // Stats
  const entered   = students.filter(s => marks[s.id] !== undefined && marks[s.id] !== "").length;
  const avgScore  = entered === 0 ? 0 : Math.round(students.reduce((sum, s) => sum + (Number(marks[s.id]) || 0), 0) / entered);
  const highest   = entered === 0 ? 0 : Math.max(...students.map(s => Number(marks[s.id]) || 0));
  const passCount = students.filter(s => (Number(marks[s.id]) || 0) >= selectedExam.passmark).length;
  const failCount = entered - passCount;

  // Full Report: combine all exams
  const buildReport = (student) => {
    let totalWeighted = 0, totalWeight = 0;
    const rows = EXAMS.map(exam => {
      const raw = localStorage.getItem(STORAGE_KEY(selectedClass.id, exam.id));
      const examMarks = raw ? JSON.parse(raw) : {};
      const score = examMarks[student.id];
      if (score !== undefined && score !== "") {
        totalWeighted += (Number(score) / exam.fullMark) * exam.weight;
        totalWeight   += exam.weight;
      }
      return { exam, score };
    });
    const finalPct = totalWeight > 0 ? Math.round((totalWeighted / totalWeight) * 100) : null;
    return { rows, finalPct };
  };

  return (
    <div className="min-h-screen bg-[#f5f4f2] w-full" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=DM+Mono:wght@400;500&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .mono { font-family: 'DM Mono', monospace; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        input[type=number] { -moz-appearance: textfield; }
        .fade-in { animation: fadeIn 0.18s ease; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:translateY(0); } }
        .row-hover:hover { background: #fafaf8; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-stone-200 h-14 flex items-center px-4 sm:px-6 justify-between sticky top-0 z-20">
        <div className="flex items-center gap-1.5">
          <button className="text-stone-400 hover:text-stone-600 text-xs flex items-center gap-1">
            Dashboard <ChevronRight size={11} />
          </button>
          <span className="text-xs font-bold text-stone-800">Exams & Marks</span>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "entry" && (
            <>
              <button
                onClick={publishAll}
                className="px-3 py-1.5 rounded-lg text-[11px] font-bold border border-violet-200 text-violet-700 bg-violet-50 hover:bg-violet-100 transition-colors hidden sm:flex items-center gap-1.5"
              >
                <Star size={11} /> Publish All
              </button>
              <button
                onClick={saveMarks}
                className={`px-4 py-1.5 rounded-lg text-[11px] font-bold shadow-sm transition-all ${
                  savedFlash ? "bg-emerald-600 text-white" : "bg-stone-900 text-white hover:bg-stone-700"
                }`}
              >
                {savedFlash ? "✓ Saved" : "Save Marks"}
              </button>
            </>
          )}
        </div>
      </header>

      <div className="p-4 sm:p-6 max-w-[1200px] mx-auto space-y-4 w-full">

        {/* ── Class + Exam Selector ───────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CLASSES.map(cls => (
            <button
              key={cls.id}
              onClick={() => setSelectedClass(cls)}
              className={`text-left p-3.5 rounded-2xl border transition-all shadow-sm ${
                selectedClass.id === cls.id
                  ? "bg-stone-900 border-stone-900 text-white ring-2 ring-stone-900/10 scale-[1.01]"
                  : "bg-white border-stone-200 text-stone-700 hover:border-stone-300 hover:shadow"
              }`}
            >
              <p className="text-xs font-bold truncate">{cls.subject}</p>
              <p className={`text-[10px] font-semibold mt-1 ${selectedClass.id === cls.id ? "text-amber-400" : "text-stone-400"}`}>
                {cls.batch}
              </p>
              <p className={`text-[10px] mt-0.5 ${selectedClass.id === cls.id ? "text-stone-300" : "text-stone-400"}`}>
                {cls.time} · {cls.room}
              </p>
            </button>
          ))}
        </div>

        {/* ── Exam Type Tabs ──────────────────────────────────────── */}
        <div className="flex items-center gap-2 flex-wrap">
          {EXAMS.map(exam => (
            <button
              key={exam.id}
              onClick={() => setSelectedExam(exam)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                selectedExam.id === exam.id
                  ? "bg-stone-900 text-white border-stone-900 shadow-md"
                  : "bg-white text-stone-600 border-stone-200 hover:border-stone-300"
              }`}
            >
              <ExamTypeBadge type={exam.type} />
              <span>{exam.label}</span>
              <span className={`text-[10px] mono ${selectedExam.id === exam.id ? "text-stone-300" : "text-stone-400"}`}>
                /{exam.fullMark}
              </span>
            </button>
          ))}

          <div className="ml-auto flex items-center gap-1 bg-white border border-stone-200 rounded-xl p-1">
            {["entry", "report"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold capitalize transition-all ${
                  activeTab === tab ? "bg-stone-900 text-white shadow-sm" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                {tab === "entry" ? "Mark Entry" : "Full Report"}
              </button>
            ))}
          </div>
        </div>

        {/* ── Stats Bar ──────────────────────────────────────────── */}
        {activeTab === "entry" && (
          <div className="flex flex-wrap items-center gap-2 fade-in">
            <StatPill icon={Users}     label="Students"  value={students.length}                        color="bg-white border-stone-200 text-stone-700" />
            <StatPill icon={Edit3}     label="Entered"   value={`${entered}/${students.length}`}        color="bg-white border-stone-200 text-stone-700" />
            <StatPill icon={TrendingUp} label="Class Avg" value={entered ? `${avgScore}/${selectedExam.fullMark}` : "—"} color="bg-white border-stone-200 text-stone-700" />
            <StatPill icon={Trophy}    label="Highest"   value={entered ? `${highest}/${selectedExam.fullMark}` : "—"} color="bg-white border-stone-200 text-stone-700" />
            <StatPill icon={CheckCircle2} label="Pass"   value={passCount}                              color="bg-emerald-50 border-emerald-200 text-emerald-700" />
            <StatPill icon={AlertCircle}  label="Fail"   value={failCount}                              color={failCount > 0 ? "bg-red-50 border-red-200 text-red-600" : "bg-white border-stone-200 text-stone-400"} />
          </div>
        )}

        {/* ── MARK ENTRY TABLE ───────────────────────────────────── */}
        {activeTab === "entry" && (
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm fade-in">
            
            {/* Table Header */}
            <div className="px-5 py-3.5 border-b border-stone-100 bg-stone-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BookOpen size={14} className="text-stone-400" />
                <span className="text-xs font-bold text-stone-800">{selectedClass.subject}</span>
                <span className="text-[10px] text-stone-400">·</span>
                <span className="text-[10px] font-semibold text-stone-500">{selectedExam.label}</span>
                <ExamTypeBadge type={selectedExam.type} />
              </div>
              <div className="flex items-center gap-2 text-[10px] text-stone-400 font-medium">
                <Clock size={10} />
                {selectedExam.date}
                <span className="ml-2 px-2 py-0.5 bg-stone-100 rounded-md text-stone-600 font-bold mono">
                  Pass: {selectedExam.passmark}/{selectedExam.fullMark}
                </span>
              </div>
            </div>

            {/* Column Headers */}
            <div className="grid grid-cols-12 px-5 py-2.5 bg-stone-50/50 border-b border-stone-100 text-[10px] font-black uppercase tracking-widest text-stone-400">
              <span className="col-span-1">#</span>
              <span className="col-span-4">Student</span>
              <span className="col-span-2 text-center">Roll</span>
              <span className="col-span-2 text-center">Attendance</span>
              <span className="col-span-1 text-center">Marks</span>
              <span className="col-span-1 text-center">Grade</span>
              <span className="col-span-1 text-center">Status</span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-stone-100">
              {students.map((student, i) => {
                const score      = marks[student.id];
                const hasScore   = score !== undefined && score !== "";
                const numScore   = Number(score);
                const pass       = hasScore && numScore >= selectedExam.passmark;
                const gi         = hasScore ? gradeInfo(numScore, selectedExam.fullMark) : null;
                const attPct     = getAttendancePct(student.id, selectedClass.id);
                const isEditing  = editingId === student.id;

                return (
                  <div
                    key={student.id}
                    className="grid grid-cols-12 items-center px-5 py-3 row-hover transition-colors"
                  >
                    {/* # */}
                    <span className="col-span-1 text-[11px] text-stone-300 mono">{String(i + 1).padStart(2, "0")}</span>

                    {/* Name */}
                    <div className="col-span-4">
                      <p className="text-xs font-bold text-stone-800">{student.name}</p>
                      <p className="text-[10px] text-stone-400 mono">ID: {student.id}</p>
                    </div>

                    {/* Roll */}
                    <div className="col-span-2 text-center">
                      <span className="text-[10px] mono font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                        {student.roll}
                      </span>
                    </div>

                    {/* Attendance from localStorage */}
                    <div className="col-span-2 flex justify-center">
                      {attPct !== null ? (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border mono ${
                          attPct >= 75
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : attPct >= 60
                            ? "bg-amber-50 text-amber-600 border-amber-200"
                            : "bg-red-50 text-red-600 border-red-200"
                        }`}>
                          {attPct}%
                        </span>
                      ) : (
                        <span className="text-[10px] text-stone-300">—</span>
                      )}
                    </div>

                    {/* Marks Input */}
                    <div className="col-span-1 flex justify-center">
                      <div className={`flex items-center gap-1 border rounded-xl px-2 py-1.5 transition-all w-16 ${
                        isEditing ? "border-stone-800 bg-stone-50 shadow-sm" : "border-stone-200 bg-white"
                      }`}>
                        <input
                          type="number"
                          min={0}
                          max={selectedExam.fullMark}
                          value={score ?? ""}
                          onChange={e => handleMark(student.id, e.target.value)}
                          onFocus={() => setEditingId(student.id)}
                          onBlur={() => setEditingId(null)}
                          placeholder="—"
                          className="w-full bg-transparent text-xs font-black text-stone-800 outline-none text-center placeholder:text-stone-300"
                        />
                        <span className="text-[9px] text-stone-300 mono shrink-0">/{selectedExam.fullMark}</span>
                      </div>
                    </div>

                    {/* Grade */}
                    <div className="col-span-1 flex justify-center">
                      {gi ? (
                        <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border mono ${gi.bg} ${gi.color}`}>
                          {gi.grade}
                        </span>
                      ) : (
                        <span className="text-[10px] text-stone-300">—</span>
                      )}
                    </div>

                    {/* Pass/Fail + Publish */}
                    <div className="col-span-1 flex justify-center">
                      {hasScore ? (
                        <button
                          onClick={() => togglePublish(student.id)}
                          className={`text-[9px] font-black uppercase tracking-wide px-2 py-1 rounded-lg border transition-all ${
                            published[student.id]
                              ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                              : pass
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                          }`}
                          title={published[student.id] ? "Published · Click to unpublish" : "Click to publish"}
                        >
                          {published[student.id] ? "✓ Pub" : pass ? "Pass" : "Fail"}
                        </button>
                      ) : (
                        <span className="text-[10px] text-stone-300">—</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-3 items-center justify-between">
              <p className="text-[11px] text-stone-400 font-medium">
                {entered} of {students.length} marks entered · Pass mark: {selectedExam.passmark}/{selectedExam.fullMark}
                {entered > 0 && ` · Pass rate: ${Math.round((passCount / entered) * 100)}%`}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-stone-400">Weight in final grade:</span>
                <span className="text-[11px] font-black text-stone-700 bg-stone-100 px-2 py-0.5 rounded-lg mono">
                  {selectedExam.weight}%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── FULL REPORT CARD TABLE ─────────────────────────────── */}
        {activeTab === "report" && (
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm fade-in">

            <div className="px-5 py-3.5 border-b border-stone-100 bg-stone-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award size={14} className="text-amber-500" />
                <span className="text-xs font-bold text-stone-800">Student Report Cards</span>
                <span className="text-[10px] text-stone-400">·</span>
                <span className="text-[10px] text-stone-500 font-semibold">{selectedClass.subject} · {selectedClass.batch}</span>
              </div>
              <span className="text-[10px] text-stone-400">Weighted aggregate across all exams</span>
            </div>

            {/* Column headers */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-stone-100">
                    <th className="text-left px-5 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400 w-8">#</th>
                    <th className="text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400">Student</th>
                    <th className="text-left px-2 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400">Attendance</th>
                    {EXAMS.map(exam => (
                      <th key={exam.id} className="text-center px-2 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400 min-w-[80px]">
                        <div className="flex flex-col items-center gap-1">
                          <ExamTypeBadge type={exam.type} />
                          <span className="mono text-[9px] text-stone-300">/{exam.fullMark}</span>
                        </div>
                      </th>
                    ))}
                    <th className="text-center px-3 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400">Final %</th>
                    <th className="text-center px-3 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400">Grade</th>
                    <th className="text-center px-3 py-3 text-[10px] font-black uppercase tracking-widest text-stone-400">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {students
                    .map(student => ({ student, report: buildReport(student) }))
                    .sort((a, b) => (b.report.finalPct ?? -1) - (a.report.finalPct ?? -1))
                    .map(({ student, report }, i) => {
                      const gi = report.finalPct !== null ? gradeInfo(report.finalPct, 100) : null;
                      const attPct = getAttendancePct(student.id, selectedClass.id);
                      const hasFail = report.rows.some(({ exam, score }) => {
                        if (score === undefined || score === "") return false;
                        return Number(score) < exam.passmark;
                      });

                      return (
                        <tr key={student.id} className="row-hover transition-colors">
                          <td className="px-5 py-3.5 text-[11px] text-stone-300 mono">{String(i + 1).padStart(2, "0")}</td>
                          <td className="px-4 py-3.5">
                            <p className="text-xs font-bold text-stone-800">{student.name}</p>
                            <p className="text-[10px] text-stone-400 mono">{student.roll}</p>
                          </td>
                          <td className="px-2 py-3.5">
                            {attPct !== null ? (
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border mono ${
                                attPct >= 75 ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : attPct >= 60 ? "bg-amber-50 text-amber-600 border-amber-200"
                                : "bg-red-50 text-red-600 border-red-200"
                              }`}>
                                {attPct}%
                              </span>
                            ) : <span className="text-[10px] text-stone-300">—</span>}
                          </td>
                          {report.rows.map(({ exam, score }) => {
                            const hasS = score !== undefined && score !== "";
                            const fail = hasS && Number(score) < exam.passmark;
                            const rowGi = hasS ? gradeInfo(Number(score), exam.fullMark) : null;
                            return (
                              <td key={exam.id} className="px-2 py-3.5 text-center">
                                {hasS ? (
                                  <div className="flex flex-col items-center gap-0.5">
                                    <span className={`text-xs font-black mono ${fail ? "text-red-600" : "text-stone-800"}`}>
                                      {score}
                                    </span>
                                    {rowGi && (
                                      <span className={`text-[9px] font-black ${rowGi.color}`}>{rowGi.grade}</span>
                                    )}
                                  </div>
                                ) : <span className="text-[10px] text-stone-300">—</span>}
                              </td>
                            );
                          })}
                          <td className="px-3 py-3.5 text-center">
                            {report.finalPct !== null ? (
                              <span className="text-xs font-black mono text-stone-800">{report.finalPct}%</span>
                            ) : <span className="text-[10px] text-stone-300">—</span>}
                          </td>
                          <td className="px-3 py-3.5 text-center">
                            {gi ? (
                              <span className={`text-xs font-black mono px-2 py-1 rounded-lg border ${gi.bg} ${gi.color}`}>
                                {gi.grade}
                              </span>
                            ) : <span className="text-[10px] text-stone-300">—</span>}
                          </td>
                          <td className="px-3 py-3.5 text-center">
                            {report.finalPct !== null ? (
                              <span className={`text-[9px] font-black uppercase tracking-wide px-2 py-1 rounded-lg border ${
                                hasFail
                                  ? "bg-red-50 text-red-600 border-red-200"
                                  : report.finalPct >= 40
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-red-50 text-red-600 border-red-200"
                              }`}>
                                {hasFail ? "Has Fail" : report.finalPct >= 40 ? "Pass" : "Fail"}
                              </span>
                            ) : <span className="text-[10px] text-stone-300">—</span>}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            {/* Footer legend */}
            <div className="px-5 py-3 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-3 items-center">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Grade Legend:</span>
              {[
                { g: "A+", c: "text-violet-600", note: "≥90%" },
                { g: "A",  c: "text-blue-600",   note: "≥80%" },
                { g: "B+", c: "text-cyan-600",   note: "≥70%" },
                { g: "B",  c: "text-teal-600",   note: "≥60%" },
                { g: "C+", c: "text-amber-600",  note: "≥50%" },
                { g: "C",  c: "text-orange-600", note: "≥40%" },
                { g: "F",  c: "text-red-600",    note: "<40%" },
              ].map(({ g, c, note }) => (
                <span key={g} className="flex items-center gap-1 text-[10px]">
                  <span className={`font-black mono ${c}`}>{g}</span>
                  <span className="text-stone-400">{note}</span>
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ExamsAndMarks;