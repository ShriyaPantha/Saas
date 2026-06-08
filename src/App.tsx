import { Routes, Route, Navigate } from "react-router-dom";
import { DataStoreProvider } from "./pages/Dashboard/TeacherDashboard/DataStore";
// import { UserProvider } from "./context/UserContext"; // Ensure this import path is correct
import TeacherLayout from "./Layouts/TeacherLayout";
import TeacherDashboard from "./pages/Dashboard/TeacherDashboard/TeacherDashboard";
import Students from "./pages/Dashboard/TeacherDashboard/Student";
import Attendance from "./pages/Dashboard/TeacherDashboard/Attendance";
import ClassAttendance from "./pages/Dashboard/TeacherDashboard/ClassAttendance";
import Assignments from "./pages/Dashboard/TeacherDashboard/Assignments";
import Salary from "./pages/Dashboard/TeacherDashboard/Salary";
import ClassStudentList from "./pages/Dashboard/TeacherDashboard/ClassStudentslist";
import Profile from "./pages/Dashboard/TeacherDashboard/Profile";
import LeaveManagement from "./pages/Dashboard/TeacherDashboard/LeaveManagement";
import Timetable from "./pages/Dashboard/TeacherDashboard/TimeTable";
import ExamsAndMarks from "./pages/Dashboard/TeacherDashboard/Exams";
import Settings from "./pages/Dashboard/TeacherDashboard/Settings";
// import { UserProvider } from "./pages/Dashboard/TeacherDashboard/UserContext";

const App = () => {
  return (
    <DataStoreProvider>
      {/* UserProvider MUST wrap the Routes for useUser() to work */}
      {/* <UserProvider> */}
        <Routes>
          <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />

          {/* Layout Wrapper */}
          <Route path="/teacher" element={<TeacherLayout />}>
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="students/:classId" element={<ClassStudentList />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="attendance/:classId" element={<ClassAttendance />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="salary" element={<Salary />} />
            <Route path="Profile" element={<Profile />} />
            <Route path="LeaveManagement" element={<LeaveManagement />} />
            <Route path="TimeTable" element={<Timetable />} />
            <Route path="Settings" element={<Settings />} />
            <Route path="Exams" element={<ExamsAndMarks />} />
          </Route>

          <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
        </Routes>
      {/* </UserProvider> */}
    </DataStoreProvider>
  );
};

export default App;