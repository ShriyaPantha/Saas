// src/pages/teacher/Students.tsx

import { Link } from "react-router-dom";
import { FaUsers, FaArrowRight, FaChalkboardTeacher } from "react-icons/fa";
// import { useDataStore } from "../../context/dataStore";
import { useDataStore } from "./DataStore";


const Students = () => {
  const { classes, students } = useDataStore();

  const totalStudents = students.length;

  return (
    <div className="p-4 md:p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Students Management</h1>
        <p className="text-slate-500 mt-2">Select a class to view and manage students.</p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="bg-white rounded-2xl shadow-sm border p-5">
          <p className="text-sm text-slate-500">Total Classes</p>
          <h2 className="text-3xl font-bold mt-2">{classes.length}</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-5">
          <p className="text-sm text-slate-500">Total Students</p>
          {/* ✅ This updates automatically when a new student is added */}
          <h2 className="text-3xl font-bold mt-2">{totalStudents}</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-5">
          <p className="text-sm text-slate-500">Active Classes</p>
          <h2 className="text-3xl font-bold mt-2">{classes.length}</h2>
        </div>
      </div>

      {/* Class cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {classes.map((cls) => {
          // Count students specifically in this class from live store
          const classStudentCount = students.filter(
            (s) => s.classId === cls.id
          ).length;

          return (
            <Link
              key={cls.id}
              to={`/teacher/students/${cls.id}`}
              className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{cls.className}</h3>
                  <p className="text-slate-500 text-sm mt-1">Section {cls.section}</p>
                </div>
                <FaChalkboardTeacher className="text-2xl text-violet-600" />
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                  <FaUsers className="text-violet-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Students</p>
                  {/* Live count from store */}
                  <p className="font-bold text-xl">{classStudentCount}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-violet-600 font-medium">
                View Students <FaArrowRight />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Students;