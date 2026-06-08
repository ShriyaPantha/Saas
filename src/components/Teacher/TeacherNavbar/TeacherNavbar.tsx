// src/components/Teacher/TeacherNavbar/TeacherNavbar.tsx

import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell, FaSearch, FaTimes,
  FaChevronDown, FaSignOutAlt, FaUserCircle,
  FaCog, FaShieldAlt, FaCheckCircle,
} from "react-icons/fa";

// ─── TYPES ────────────────────────────────────────────────────────────────────

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "assignment" | "attendance" | "notice" | "exam";
};

type Teacher = {
  name: string;
  role: string;
  email: string;
  initials: string;
};

interface TeacherNavbarProps {
  onMenuToggle?: () => void;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
}

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const mockTeacher: Teacher = {
  name: "Roshan Shrestha",
  role: "Computer Science Teacher",
  email: "roshan@edusmart.edu.np",
  initials: "RS",
};

const mockNotifications: Notification[] = [
  { id: 1, title: "New Assignment Submitted", message: "18 students submitted DBMS assignment", time: "2 min ago",  read: false, type: "assignment" },
  { id: 2, title: "Attendance Alert",          message: "Grade 10B attendance below 80% today",  time: "1 hr ago",  read: false, type: "attendance" },
  { id: 3, title: "Exam Schedule Updated",    message: "Final exam rescheduled to June 20",     time: "3 hrs ago", read: false, type: "exam"       },
  { id: 4, title: "Notice from Principal",    message: "Faculty meeting on June 8 at 11 AM",    time: "1 day ago", read: true,  type: "notice"     },
  { id: 5, title: "Assignment Deadline",      message: "Data Structures assignment due tomorrow", time: "2 days ago", read: true, type: "assignment" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const notifColor = (type: Notification["type"]) => {
  switch (type) {
    case "assignment": return "bg-violet-100 text-violet-600";
    case "attendance": return "bg-red-100 text-red-600";
    case "exam":       return "bg-amber-100 text-amber-600";
    case "notice":     return "bg-blue-100 text-blue-600";
  }
};

const notifIcon = (type: Notification["type"]) => {
  switch (type) {
    case "assignment": return "📋";
    case "attendance": return "✅";
    case "exam":       return "📝";
    case "notice":     return "📢";
  }
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────

const TeacherNavbar = ({ onMenuToggle, searchValue = "", onSearchChange }: TeacherNavbarProps) => {
  const navigate = useNavigate();

  // UI state
  const [mobileSearchOpen,  setMobileSearchOpen]  = useState(false);
  const [profileOpen,       setProfileOpen]        = useState(false);
  const [notifOpen,         setNotifOpen]          = useState(false);
  const [loginModalOpen,    setLoginModalOpen]      = useState(false);
  const [isLoggedIn,         setIsLoggedIn]          = useState(true);

  // Login form
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Refs for click-outside
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current   && !notifRef.current.contains(e.target as Node))   setNotifOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ── Auth handlers ────────────────────────────────────────────────────────

  const handleLogin = async () => {
    setLoginError("");
    if (!loginForm.email || !loginForm.password) {
      setLoginError("Please fill in all fields.");
      return;
    }
    setLoginLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    if (loginForm.email === "roshan@edusmart.edu.np" && loginForm.password === "teacher123") {
      setIsLoggedIn(true);
      setLoginModalOpen(false);
      setLoginForm({ email: "", password: "" });
    } else {
      setLoginError("Invalid email or password.");
    }
    setLoginLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfileOpen(false);
    setLoginModalOpen(true);
  };

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const markOneRead = (id: number) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <>
      {/* Header Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm px-4 md:px-6 h-16 flex items-center justify-between gap-4 w-full">
        
        {/* Responsive Hamburger Toggle Button - 3 Horizontal Lines */}
        <button
          onClick={onMenuToggle}
          type="button"
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600 flex flex-col gap-1 w-9 h-9 items-center justify-center shrink-0 transition-colors"
        >
          <span className="w-5 h-0.5 bg-slate-600 rounded-full transition-transform"></span>
          <span className="w-5 h-0.5 bg-slate-600 rounded-full transition-opacity"></span>
          <span className="w-5 h-0.5 bg-slate-600 rounded-full transition-transform"></span>
        </button>

        {/* Desktop View Search Bar Box Layout Panel */}
        <div className="hidden lg:flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 w-full max-w-md transition-all focus-within:bg-white focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10">
          <FaSearch className="text-slate-400 text-sm shrink-0" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search students, classes, assignments..."
            className="bg-transparent outline-none ml-3 w-full text-sm text-slate-700 placeholder:text-slate-400"
          />
        </div>

        {/* Small screen Portal Text Branding Header Node */}
        <div className="lg:hidden block mr-auto">
          <h1 className="font-bold text-slate-800 text-base md:text-lg truncate">Teacher Portal</h1>
        </div>

        {/* Action Options Area Shell Wrapper */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

          {/* Search Trigger Button Container on Mobile */}
          <button
            onClick={() => setMobileSearchOpen(true)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <FaSearch size={16} />
          </button>

          {/* Notifications Dropdown element box wrap */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); }}
              className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors"
            >
              <FaBell className="text-base sm:text-lg" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Menu Options Panel Overlay dropdown view element */}
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2">
                    <FaBell className="text-violet-600 text-sm" />
                    <span className="font-semibold text-slate-800 text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-violet-100 text-violet-700 text-xs px-2 py-0.5 rounded-full font-semibold">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-xs text-violet-600 hover:text-violet-800 font-medium flex items-center gap-1"
                    >
                      <FaCheckCircle size={11} /> Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markOneRead(n.id)}
                      className={`flex gap-3 px-4 py-3 cursor-pointer transition hover:bg-slate-50 ${!n.read ? "bg-violet-50/40" : ""}`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 ${notifColor(n.type)}`}>
                        {notifIcon(n.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-xs font-semibold truncate ${!n.read ? "text-slate-800" : "text-slate-600"}`}>
                            {n.title}
                          </p>
                          {!n.read && <span className="w-2 h-2 bg-violet-500 rounded-full shrink-0" />}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-snug">{n.message}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-3 border-t border-slate-100 text-center">
                  <button className="text-xs text-violet-600 hover:text-violet-800 font-medium">
                    View all notifications →
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" />

          {/* User Profile dropdown frame controls */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => { setProfileOpen((v) => !v); setNotifOpen(false); }}
              className="flex items-center gap-2 hover:bg-slate-100 rounded-xl px-1.5 sm:px-2 py-1.5 transition-colors"
            >
              {isLoggedIn ? (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-md shrink-0">
                  {mockTeacher.initials}
                </div>
              ) : (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                  <FaUserCircle size={18} />
                </div>
              )}

              <div className="hidden md:block text-left min-w-0">
                <p className="text-sm font-semibold text-slate-800 leading-tight truncate">
                  {isLoggedIn ? mockTeacher.name : "Guest"}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {isLoggedIn ? mockTeacher.role : "Not logged in"}
                </p>
              </div>
              <FaChevronDown className={`hidden md:block text-xs text-slate-400 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Profile Menu Dropdown Overlay Pane Elements */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {isLoggedIn ? (
                  <>
                    <div className="px-4 py-4 bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center font-bold text-base shrink-0">
                          {mockTeacher.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{mockTeacher.name}</p>
                          <p className="text-xs opacity-85 truncate">{mockTeacher.role}</p>
                          <p className="text-xs opacity-60 mt-0.5 truncate">{mockTeacher.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="py-1.5">
                      <button
                        onClick={() => { navigate("/teacher/profile"); setProfileOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition text-left"
                      >
                        <FaUserCircle className="text-slate-400" /> My Profile
                      </button>
                      <button
                        onClick={() => { navigate("/teacher/settings"); setProfileOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition text-left"
                      >
                        <FaCog className="text-slate-400" /> Settings
                      </button>
                      <button
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition text-left"
                      >
                        <FaShieldAlt className="text-slate-400" /> Change Password
                      </button>
                    </div>

                    <div className="border-t border-slate-100 py-1.5">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition text-left font-medium"
                      >
                        <FaSignOutAlt /> Sign Out
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="py-2">
                    <div className="px-4 py-4 text-center border-b border-slate-100">
                      <FaUserCircle className="text-4xl text-slate-300 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">You are not logged in</p>
                    </div>
                    <button
                      onClick={() => { setLoginModalOpen(true); setProfileOpen(false); }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm text-violet-600 hover:bg-violet-50 transition font-semibold"
                    >
                      Sign In to your account →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── RESPONSIVE FULL SCREEN MOBILE SEARCH MODAL OVERLAY ── */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 bg-white z-50 p-4 lg:hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
              <FaSearch className="text-slate-400 shrink-0 text-sm" />
              <input
                type="text"
                autoFocus
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Search students, classes, assignments..."
                className="bg-transparent outline-none ml-3 w-full text-sm text-slate-700"
              />
            </div>
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="p-3 bg-slate-100 rounded-xl text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <FaTimes size={14} />
            </button>
          </div>

          <div className="mt-6 overflow-y-auto flex-1">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Quick Links</h3>
            <div className="space-y-1">
              {[
                { label: "Attendance Management", path: "/teacher/attendance" },
                { label: "Assignments Dashboard",  path: "/teacher/assignments" },
                { label: "Students List Directory",path: "/teacher/students"   },
                { label: "Salary Details",         path: "/teacher/salary"     },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => { navigate(item.path); setMobileSearchOpen(false); }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition text-left"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                  <span className="text-sm text-slate-700 font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── SIGN-IN ENTRY SCREEN BOX MODAL POPUP ────────────────────────── */}
      {loginModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 px-6 py-6 text-white text-center relative">
              <button
                onClick={() => setLoginModalOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <FaTimes size={12} />
              </button>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-2 text-lg font-bold shadow-inner">
                RS
              </div>
              <h2 className="text-base sm:text-lg font-bold">Welcome Back</h2>
              <p className="text-[11px] opacity-75 mt-0.5">Sign in to EduSmart Teacher Portal</p>
            </div>

            <div className="px-6 py-5 space-y-3.5">
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">
                  {loginError}
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="roshan@edusmart.edu.np"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-2 text-slate-600 cursor-pointer user-select-none">
                  <input type="checkbox" className="rounded text-violet-600 focus:ring-violet-400" /> Remember me
                </label>
                <button className="text-violet-600 hover:underline bg-transparent border-none p-0 cursor-pointer">Forgot password?</button>
              </div>

              <button
                onClick={handleLogin}
                disabled={loginLoading}
                className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white py-2 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 mt-2 shadow-md shadow-violet-600/10"
              >
                {loginLoading ? "Signing in..." : "Sign In"}
              </button>

              <p className="text-center text-[10px] text-slate-400">
                Demo: roshan@edusmart.edu.np / teacher123
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeacherNavbar;