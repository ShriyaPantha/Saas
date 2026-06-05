import { Routes, Route, Navigate } from "react-router-dom";

import StudentLayout from "./Layouts/StudentLayout";
import TeacherLayout from "./Layouts/TeacherLayout";

import StudentDashboard from "./pages/Dashboard/StudentDashboard/StudentDashboard";
import TeacherDashboard from "./pages/Dashboard/TeacherDashboard/TeacherDashboard";

const App: React.FC = () => {
  return (
    <Routes>

      {/* default */}
      <Route path="/" element={<Navigate to="/student/dashboard" replace />} />

      {/* STUDENT ROUTES */}
      <Route path="/student" element={<StudentLayout />}>
        <Route path="dashboard" element={<StudentDashboard />} />
      </Route>

      {/* TEACHER ROUTES */}
      <Route path="/teacher" element={<TeacherLayout />}>
        <Route path="dashboard" element={<TeacherDashboard />} />
      </Route>

    </Routes>
  );
};

export default App;