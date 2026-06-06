// src/pages/teacher/Attendance.tsx

import { Link } from "react-router-dom";
import { FaClipboardCheck, FaArrowRight, FaHistory } from "react-icons/fa";
import { useDataStore } from "./DataStore";

const Attendance = () => {
  const { classes, getStudentsByClass } = useDataStore();

  // Mock helper (replace with real store function later)
  const getTodayStatus = (classId: string) => {
    // return "pending" | "done"
    return Math.random() > 0.5 ? "done" : "pending";
  };

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Attendance Management</h1>
        <p className="text-slate-500">
          Select a class to manage today's attendance
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {classes.map((cls) => {
          const count = getStudentsByClass(cls.id).length;
          const todayStatus = getTodayStatus(cls.id);

          return (
            <div
              key={cls.id}
              className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-lg transition-all"
            >
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{cls.className}</h3>
                  <p className="text-slate-500 text-sm mt-1">
                    Attendance Overview
                  </p>
                </div>
                <FaClipboardCheck className="text-violet-600 text-2xl" />
              </div>

              {/* Stats */}
              <div className="mt-6 flex justify-between">
                <div>
                  <p className="text-xs text-slate-500">Students</p>
                  <p className="font-bold text-xl">{count}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Today Status</p>
                  <p
                    className={`font-bold text-xl ${
                      todayStatus === "done"
                        ? "text-green-600"
                        : "text-orange-500"
                    }`}
                  >
                    {todayStatus.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 space-y-3">
                {/* Take today's attendance */}
                <Link
                  to={`/teacher/attendance/${cls.id}?date=${getTodayDate()}`}
                  className="flex items-center justify-between bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition"
                >
                  Take Today's Attendance <FaArrowRight />
                </Link>

                {/* History */}
                <Link
                  to={`/teacher/attendance/${cls.id}/history`}
                  className="flex items-center gap-2 text-slate-600 hover:text-violet-600 text-sm font-medium"
                >
                  <FaHistory />
                  View Previous Attendance
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Attendance;