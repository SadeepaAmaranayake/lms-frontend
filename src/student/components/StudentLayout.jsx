import { Navigate, Outlet, useNavigate } from "react-router";
import { getStudentById } from "../data/studentMockData";
import StudentSidebar, { StudentBottomNav, StudentTopBar } from "./StudentSidebar";

export default function StudentLayout() {
  const navigate = useNavigate();
  const student = getStudentById(sessionStorage.getItem("student-id"));

  if (!student) {
    return <Navigate to="/student/login" replace />;
  }

  function handleLogout() {
    sessionStorage.removeItem("student-authenticated");
    sessionStorage.removeItem("student-phone");
    sessionStorage.removeItem("student-id");
    sessionStorage.removeItem("pending-student-id");
    navigate("/student/login", { replace: true });
  }

  return (
    <div className="min-h-svh overflow-x-clip bg-paper">
      <StudentSidebar student={student} onLogout={handleLogout} />
      <StudentTopBar student={student} onLogout={handleLogout} />

      <div className="md:pl-64">
        {/* pb-24 keeps the last row clear of the fixed mobile tab bar. */}
        <main className="mx-auto max-w-[1400px] px-4 pt-5 pb-24 sm:px-6 md:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>

      <StudentBottomNav />
    </div>
  );
}
