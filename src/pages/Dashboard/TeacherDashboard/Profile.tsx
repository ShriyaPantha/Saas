// src/pages/teacher/TeacherDashboard.tsx

import { useNavigate } from "react-router-dom";
import {
  Calendar, GraduationCap, ClipboardCheck, FileText,
  Bell, Users, BookOpen, TrendingUp, Clock,
  ChevronRight, CheckCircle, AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis,
} from "recharts";
import { useDataStore } from "./DataStore";
// import { useDataStore } from "../../context/dataStore";

const teacher = {
  name: "Roshan Shrestha",
  role: "Associate Professor",
  department: "Computer Science",
  id: "TCH20180042",
  subjects: ["Data Structures", "DBMS", "Algorithms"],
};

const COLORS = ["#6366f1", "#ef4444", "#f59e0b"];

const weeklyData = [
  { day: "Mon", attendance: 90 },
  { day: "Tue", attendance: 85 },
  { day: "Wed", attendance: 88 },
  { day: "Thu", attendance: 82 },
  { day: "Fri", attendance: 91 },
  { day: "Sat", attendance: 78 },
];

const todaySchedule = [
  { time: "08:00 AM", subject: "Data Structures", room: "Room B1-205", batch: "BCA 3rd Sem", status: "done"     },
  { time: "10:00 AM", subject: "DBMS",            room: "Room A2-101", batch: "CSIT 3rd Sem",status: "ongoing"  },
  { time: "01:00 PM", subject: "Algorithms",       room: "Room C3-302", batch: "BIT 5th Sem", status: "upcoming" },
  { time: "03:00 PM", subject: "Data Structures Lab", room: "Lab-04",  batch: "BCA 3rd Sem", status: "upcoming" },
];

const notifications = [
  { text: "Assignments submitted for DBMS",        time: "2h ago",  type: "info"    },
  { text: "Exam schedule updated for June 15",      time: "5h ago",  type: "warning" },
  { text: "Faculty meeting – June 8 at 11:00 AM",  time: "1d ago",  type: "info"    },
];

const pendingTasks = [
  { task: "Grade DBMS Mid-Term Papers",              due: "Jun 10", priority: "high"   },
  { task: "Upload Data Structures Notes (Unit 5)",   due: "Jun 12", priority: "medium" },
  { task: "Submit Attendance Report – May",          due: "Jun 14", priority: "medium" },
  { task: "Prepare Algorithms Final Questions",      due: "Jun 18", priority: "low"    },
];

const Profile = () => {
  const navigate = useNavigate();

  // ── Live data from store ────────────────────────────────────────────────────
  const { totalStudents, assignments, classes } = useDataStore();

  const activeAssignments = assignments.filter((a) => a.status === "Active").length;

  const avgAttendance = Math.round(
    classes.reduce((sum, cls) => sum + parseInt(cls.attendance), 0) / classes.length
  );

  const attendanceData = [
    { name: "Present", value: avgAttendance         },
    { name: "Absent",  value: 100 - avgAttendance - 4 },
    { name: "Late",    value: 4                     },
  ];

  const stats = [
    { title: "Total Students",       value: totalStudents.toString(), icon: Users,         trend: "Across all classes",  color: "text-indigo-600", bg: "bg-indigo-50",  link: "/teacher/students"    },
    { title: "Classes Today",        value: "4",                      icon: BookOpen,       trend: "2 remaining",         color: "text-emerald-600",bg: "bg-emerald-50", link: "/teacher/attendance"  },
    { title: "Avg. Attendance",      value: `${avgAttendance}%`,      icon: ClipboardCheck, trend: "+3% this week",       color: "text-blue-600",   bg: "bg-blue-50",    link: "/teacher/attendance"  },
    { title: "Active Assignments",   value: activeAssignments.toString(), icon: FileText,   trend: "Pending review",      color: "text-orange-600", bg: "bg-orange-50",  link: "/teacher/assignments" },
  ];

  return (
    <div className="p-3 bg-slate-50 min-h-screen space-y-4">

      {/* ── TOP ─────────────────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-3">

        {/* HERO */}
        <div className="lg:col-span-2 bg-gradient-to-r from-violet-700 to-indigo-700 text-white rounded-xl p-5 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute right-20 bottom-0 w-24 h-24 bg-white/5 rounded-full" />

          <p className="text-[10px] tracking-widest opacity-70 uppercase">Teacher Dashboard</p>
          <h1 className="text-2xl font-bold mt-1">Welcome, {teacher.name} 👋</h1>
          <p className="text-xs opacity-75 mt-1">
            "A great teacher inspires students to surpass their limits."
          </p>

          <div className="flex flex-wrap gap-2 mt-4 text-xs">
            <span className="bg-white/15 px-3 py-1 rounded-full flex items-center gap-1">
              <GraduationCap size={11} /> {teacher.role}
            </span>
            <span className="bg-white/15 px-3 py-1 rounded-full">{teacher.department}</span>
            <span className="bg-white/15 px-3 py-1 rounded-full">{teacher.id}</span>
          </div>

          <div className="mt-4 flex gap-2 flex-wrap">
            {teacher.subjects.map((s, i) => (
              <span key={i} className="bg-white/20 text-[10px] px-2 py-0.5 rounded border border-white/20">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* NEXT CLASS */}
        <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold">Next Class</span>
            <button
              onClick={() => navigate("/teacher/attendance")}
              className="text-blue-600 text-xs flex items-center gap-0.5"
            >
              View All <ChevronRight size={11} />
            </button>
          </div>

          <div>
            <p className="text-sm font-bold mt-2 text-slate-800">Database Management System</p>
            <p className="text-[11px] text-slate-500 mt-0.5">CSIT 3rd Sem · Room A2-101</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
              <Calendar size={11} /> June 7, 2026
              <Clock size={11} className="ml-1" /> 10:00 AM
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 mt-3 text-center text-[10px]">
            {[["00","Days"],["00","Hrs"],["38","Mins"],["51","Secs"]].map(([val, label], i) => (
              <div key={i} className={`p-1.5 rounded-lg ${["bg-blue-50 text-blue-700","bg-purple-50 text-purple-700","bg-green-50 text-green-700","bg-red-50 text-red-700"][i]}`}>
                <div className="font-bold text-sm">{val}</div>
                <div className="opacity-70">{label}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/teacher/attendance")}
            className="mt-3 w-full bg-indigo-600 text-white text-xs py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            View Class Schedule →
          </button>
        </div>
      </div>

      {/* ── STATS ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {stats.map((s, i) => (
          <div
            key={i}
            onClick={() => navigate(s.link)}
            className="bg-white p-3 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide">{s.title}</p>
                <p className="text-xl font-bold text-slate-800 mt-0.5">{s.value}</p>
                <p className={`text-[10px] mt-1 font-medium ${i === 3 ? "text-orange-500" : "text-emerald-500"}`}>
                  {s.trend}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${s.bg}`}>
                <s.icon size={16} className={s.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── MIDDLE ──────────────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-3">

        {/* TODAY'S SCHEDULE */}
        <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-xs font-bold text-slate-800">Today's Schedule</p>
              <p className="text-[10px] text-slate-400">Your classes and activities for today</p>
            </div>
            <button
              onClick={() => navigate("/teacher/attendance")}
              className="text-blue-600 text-xs"
            >
              View Timetable
            </button>
          </div>

          <div className="space-y-2">
            {todaySchedule.map((cls, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 p-2 rounded-lg border ${
                  cls.status === "ongoing"  ? "bg-indigo-50 border-indigo-200" :
                  cls.status === "done"     ? "bg-slate-50 border-slate-100 opacity-60" :
                  "bg-white border-slate-100"
                }`}
              >
                <div className="text-[10px] text-slate-500 w-14 text-right shrink-0">{cls.time}</div>
                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  cls.status === "ongoing" ? "bg-indigo-500 ring-2 ring-indigo-200" :
                  cls.status === "done"    ? "bg-slate-300" : "bg-slate-200"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">{cls.subject}</p>
                  <p className="text-[10px] text-slate-400">{cls.batch} · {cls.room}</p>
                </div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                  cls.status === "ongoing" ? "bg-indigo-100 text-indigo-700" :
                  cls.status === "done"    ? "bg-slate-100 text-slate-500" :
                  "bg-amber-50 text-amber-600"
                }`}>
                  {cls.status === "ongoing" ? "In Progress" : cls.status === "done" ? "Done" : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PIE CHART */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-1">
            <p className="text-xs font-bold text-slate-800">Class Attendance</p>
            <span className="text-[10px] text-slate-400">This Week</span>
          </div>

          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={attendanceData} dataKey="value" innerRadius={45} outerRadius={65}>
                {attendanceData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="text-center -mt-2">
            <p className="text-2xl font-bold text-indigo-600">{avgAttendance}%</p>
            <p className="text-[10px] text-slate-400">Avg. Attendance</p>
          </div>

          <div className="mt-3 space-y-1">
            {[["Present", `${avgAttendance}%`, "#6366f1"], ["Absent", `${100 - avgAttendance - 4}%`, "#ef4444"], ["Late", "4%", "#f59e0b"]].map(([label, val, color], i) => (
              <div key={i} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: color }} />
                  <span className="text-slate-600">{label}</span>
                </div>
                <span className="font-semibold text-slate-700">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM ──────────────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-3">

        {/* BAR CHART */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-xs font-bold text-slate-800 mb-3">Weekly Attendance Trend</p>
          <ResponsiveContainer width="100%" height={130}>
            <BarChart data={weeklyData} barSize={18}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="attendance" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PENDING TASKS */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-bold text-slate-800">Pending Tasks</p>
            <button
              onClick={() => navigate("/teacher/assignments")}
              className="text-blue-600 text-xs"
            >
              View All
            </button>
          </div>
          <div className="space-y-2">
            {pendingTasks.map((t, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className={`mt-0.5 shrink-0 ${
                  t.priority === "high" ? "text-red-500" :
                  t.priority === "medium" ? "text-amber-500" : "text-slate-300"
                }`}>
                  <AlertCircle size={13} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium text-slate-700 leading-tight">{t.task}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Due: {t.due}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NOTIFICATIONS */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1">
            <Bell size={13} /> Notifications
            <span className="ml-auto bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">3</span>
          </p>
          <div className="space-y-3">
            {notifications.map((n, i) => (
              <div key={i} className="flex gap-2 items-start">
                <div className={`mt-0.5 shrink-0 ${n.type === "warning" ? "text-amber-500" : "text-indigo-500"}`}>
                  <CheckCircle size={13} />
                </div>
                <div>
                  <p className="text-[11px] text-slate-700 leading-tight">{n.text}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;