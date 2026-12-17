import { Navigate, Outlet, useNavigate } from "react-router";
import { getStudentById } from "../data/studentMockData";
import StudentSidebar from "./StudentSidebar";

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
    <div className="min-h-screen overflow-x-clip bg-background md:flex">
      <StudentSidebar student={student} onLogout={handleLogout} />

      <main className="mx-auto w-full max-w-[1400px] min-w-0 flex-1 px-5 pt-16 pb-24 sm:px-10 md:pt-24 lg:px-16">
        <Outlet />
      </main>
    </div>
  );
}
