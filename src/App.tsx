// src/App.tsx

import {  Routes, Route, Navigate } from "react-router-dom";
import { DataStoreProvider } from "./pages/Dashboard/TeacherDashboard/DataStore";
// import { Layout } from "lucide-react";
// import TeacherLayout from "./layouts/TeacherLayout
import TeacherDashboard from "./pages/Dashboard/TeacherDashboard/Profile";
import Students from "./pages/Dashboard/TeacherDashboard/Student";
import Attendance from "./pages/Dashboard/TeacherDashboard/Attendance";
import ClassAttendance from "./pages/Dashboard/TeacherDashboard/ClassAttendance";
import Assignments from "./pages/Dashboard/TeacherDashboard/Assignments";
import Salary from "./pages/Dashboard/TeacherDashboard/Salary";
import ClassStudentList from "./pages/Dashboard/TeacherDashboard/ClassStudentslist";
import TeacherLayout from "./Layouts/TeacherLayout";
// import { DataStoreProvider } from "./context/dataStore";
// import Layout from "./components/Layout";

// import TeacherDashboard from "./pages/teacher/TeacherDashboard";
// import Students         from "./pages/teacher/Students";
// import ClassStudentList from "./pages/teacher/ClassStudentList";
// import Attendance       from "./pages/teacher/Attendance";
// import ClassAttendance  from "./pages/teacher/ClassAttendance";
// import Assignments      from "./pages/teacher/Assignments";
// import Salary           from "./pages/teacher/Salary";

const App = () => {
  return (
    <DataStoreProvider>
      {/* <BrowserRouter> */}
        <Routes>

          {/* Redirect root → dashboard */}
          <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />

          {/* All teacher pages share the Layout (sidebar + navbar) */}
          <Route path="/teacher" element={<TeacherLayout />}>
            <Route path="dashboard"              element={<TeacherDashboard />} />
            <Route path="students"               element={<Students />} />
            <Route path="students/:classId"      element={<ClassStudentList />} />
            <Route path="attendance"             element={<Attendance />} />
            <Route path="attendance/:classId"    element={<ClassAttendance />} />
            <Route path="assignments"            element={<Assignments />} />
            <Route path="salary"                 element={<Salary />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />

        </Routes>
      {/* </BrowserRouter> */}
    </DataStoreProvider>
  );
};

export default App;