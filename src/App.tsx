import { Routes, Route, Navigate } from "react-router-dom";

import StudentLayout from "./Layouts/StudentLayout";

import StudentDashboard from "./pages/Dashboard/StudentDashboard/StudentDashboard";


function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentLayout />}>
        <Route
          index
          element={<Navigate to="/StudentDashboard" replace />}
        />

        <Route
          path="StudentDashboard"
          element={<StudentDashboard />}
        />

      
      </Route>
    </Routes>
  );
}

export default App;