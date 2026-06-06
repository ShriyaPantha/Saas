// src/context/dataStore.tsx

import { createContext, useContext, useState, type ReactNode } from "react";

// ─── TYPES ───────────────────────────────────────────────────────────────────

export type Student = {
  id: number;
  roll: number;
  name: string;
  classId: string;
  status: "Present" | "Absent" | "Leave";
};

export type ClassInfo = {
  id: string;
  className: string;
  students: number;
  attendance: string;
  section: string;
};

export type Assignment = {
  id: number;
  title: string;
  className: string;
  subject: string;
  description: string;
  deadline: string;
  status: "Active" | "Completed";
};

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────

const initialClasses: ClassInfo[] = [
  { id: "10A",    className: "Grade 10A",           students: 32, attendance: "94%", section: "A" },
  { id: "10B",    className: "Grade 10B",           students: 28, attendance: "91%", section: "B" },
  { id: "11SCI",  className: "Grade 11 Science",    students: 35, attendance: "96%", section: "Science" },
  { id: "12MGT",  className: "Grade 12 Management", students: 30, attendance: "88%", section: "Management" },
];

const initialStudents: Student[] = [
  { id: 1, roll: 1, name: "Ram Sharma",    classId: "10A",   status: "Present" },
  { id: 2, roll: 2, name: "Sita Karki",    classId: "10A",   status: "Present" },
  { id: 3, roll: 3, name: "Hari Thapa",    classId: "10A",   status: "Absent"  },
  { id: 4, roll: 1, name: "Anita Rai",     classId: "10B",   status: "Present" },
  { id: 5, roll: 2, name: "Bikash Magar",  classId: "10B",   status: "Present" },
  { id: 6, roll: 1, name: "Priya Shrestha",classId: "11SCI", status: "Present" },
  { id: 7, roll: 2, name: "Sunil Tamang",  classId: "11SCI", status: "Leave"   },
  { id: 8, roll: 1, name: "Nisha Gurung",  classId: "12MGT", status: "Present" },
];

const initialAssignments: Assignment[] = [];

// ─── CONTEXT TYPE ─────────────────────────────────────────────────────────────

type DataStoreContextType = {
  classes: ClassInfo[];
  students: Student[];
  assignments: Assignment[];

  // Students
  addStudent: (student: Omit<Student, "id" | "roll">) => void;
  deleteStudent: (id: number) => void;
  updateAttendance: (id: number, status: Student["status"]) => void;

  // Assignments
  addAssignment: (assignment: Omit<Assignment, "id" | "status">) => void;
  deleteAssignment: (id: number) => void;

  // Derived helpers
  totalStudents: number;
  getStudentsByClass: (classId: string) => Student[];
};

// ─── CONTEXT ──────────────────────────────────────────────────────────────────

const DataStoreContext = createContext<DataStoreContextType | null>(null);

export const DataStoreProvider = ({ children }: { children: ReactNode }) => {
  const [classes]                   = useState<ClassInfo[]>(initialClasses);
  const [students, setStudents]     = useState<Student[]>(initialStudents);
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);

  // ── Student actions ────────────────────────────────────────────────────────

  const addStudent = (data: Omit<Student, "id" | "roll">) => {
    const classStudents = students.filter((s) => s.classId === data.classId);
    const newStudent: Student = {
      id: Date.now(),
      roll: classStudents.length + 1,
      ...data,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const deleteStudent = (id: number) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const updateAttendance = (id: number, status: Student["status"]) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  // ── Assignment actions ─────────────────────────────────────────────────────

  const addAssignment = (data: Omit<Assignment, "id" | "status">) => {
    const newAssignment: Assignment = {
      id: Date.now(),
      ...data,
      status: "Active",
    };
    setAssignments((prev) => [newAssignment, ...prev]);
  };

  const deleteAssignment = (id: number) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  // ── Derived ────────────────────────────────────────────────────────────────

  const totalStudents = students.length;

  const getStudentsByClass = (classId: string) =>
    students.filter((s) => s.classId === classId);

  return (
    <DataStoreContext.Provider
      value={{
        classes,
        students,
        assignments,
        addStudent,
        deleteStudent,
        updateAttendance,
        addAssignment,
        deleteAssignment,
        totalStudents,
        getStudentsByClass,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
};

// ─── HOOK ─────────────────────────────────────────────────────────────────────

export const useDataStore = (): DataStoreContextType => {
  const ctx = useContext(DataStoreContext);
  if (!ctx) throw new Error("useDataStore must be used inside DataStoreProvider");
  return ctx;
};