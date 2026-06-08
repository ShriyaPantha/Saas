// src/components/Teacher/TeacherSidebar/TeacherSidebar.tsx

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardCheck,
  BookOpen,
  Users,
  DollarSign,
  User,
  Settings,
  Shield,
  HelpCircle,
  BookCheck,
  CalendarDays,
  CalendarX,
  MessageSquare,
  X,
} from "lucide-react";

interface TeacherSidebarProps {
  teacher?: {
    name: string;
    role: string;
    avatar: string;
    image?: string;
  };
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/teacher/dashboard" },
  { label: "Students", icon: Users, path: "/teacher/students" },
  { label: "Attendance", icon: ClipboardCheck, path: "/teacher/attendance" },
  { label: "Assignments", icon: BookOpen, path: "/teacher/assignments" },

  { label: "Exams & Marks", icon: BookCheck, path: "/teacher/Exams" },
  { label: "Timetable", icon: CalendarDays, path: "/teacher/Timetable" },
  { label: "Leave Management", icon: CalendarX, path: "/teacher/LeaveManagement" },
  // { label: "Messages", icon: MessageSquare, path: "/teacher/messages" },

  { label: "Salary", icon: DollarSign, path: "/teacher/salary" },
  { label: "Profile", icon: User, path: "/teacher/profile" },
  { label: "Settings", icon: Settings, path: "/teacher/Settings" },
];

const TeacherSidebar = ({
  teacher = {
    name: "Roshan Shrestha",
    role: "Computer Science Teacher",
    avatar: "RS",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  isOpen = false,
  onClose,
}: TeacherSidebarProps) => {
  return (
    <>
      {/* Mobile Dimmer Backdrop overlay - Closes view when space outside sidebar drawer container is selected */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden block"
          onClick={onClose}
        />
      )}

      {/* Sidebar Shell Frame Container */}
      <aside 
        className={`fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        {/* Header Branding Panel Container */}
        <div className="h-16 px-6 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm shrink-0">
              <Shield size={18} className="text-white" />
            </div>

            <div>
              <h2 className="font-bold text-slate-800 text-base leading-tight">
                EduSmart
              </h2>
              <p className="text-[11px] text-slate-500">Teacher Portal</p>
            </div>
          </div>

          {/* Close button inside mobile menu drawer views */}
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 lg:hidden block transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Teacher Profile Card Information (COMPACT Layout Frame) */}
        <div className="px-4 py-3 border-b border-slate-200 shrink-0">
          <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
            <img
              src={teacher.image}
              alt="Teacher Profile Picture"
              className="w-10 h-10 rounded-full object-cover border border-blue-500 shrink-0"
            />

            <div className="leading-tight min-w-0">
              <h3 className="font-semibold text-slate-800 text-sm truncate">
                {teacher.name}
              </h3>

              <p className="text-[11px] text-slate-500 truncate">
                {teacher.role}
              </p>

              <div className="flex items-center gap-2 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                <span className="text-[11px] text-green-600 font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Core Panel Area (SCROLLABLE Area Container) */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose} // Auto-closes mobile slide view menu upon selecting link
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm font-medium"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={18}
                    className={`shrink-0 transition-colors ${
                      isActive ? "text-white" : "text-slate-400 group-hover:text-slate-700"
                    }`}
                  />
                  <span className="text-sm">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          {/* NEED HELP SECTION INSIDE THE SCROLL CONTAINER */}
          <div className="pt-4 border-t border-slate-200 mt-4">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <HelpCircle size={16} className="text-blue-600 shrink-0" />
                <h4 className="font-semibold text-slate-800 text-xs">
                  Need Help?
                </h4>
              </div>

              <p className="text-[11px] text-slate-500 mb-2 leading-relaxed">
                Contact support for assistance anytime.
              </p>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded-lg text-xs font-medium transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default TeacherSidebar;