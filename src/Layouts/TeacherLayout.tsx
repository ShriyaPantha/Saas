import { Outlet } from "react-router-dom";
import TeacherSidebar from "../components/Teacher/TeacherSidebar/TeacherSidebar";
import TeacherNavbar from "../components/Teacher/TeacherNavbar/TeacherNavbar";

const TeacherLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <TeacherSidebar />

      <div className="md:ml-64 min-h-screen">
        <TeacherNavbar />

        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;