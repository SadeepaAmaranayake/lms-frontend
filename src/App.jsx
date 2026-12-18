import { Navigate, Route, Routes, useParams } from "react-router";
import RequiredStudent from "./student/components/RequiredStudent";
import StudentLayout from "./student/components/StudentLayout";
import StudentClasses from "./student/pages/StudentClasses";
import StudentCoursePlayer from "./student/pages/StudentCoursePlayer";
import StudentCourses from "./student/pages/StudentCourses";
import StudentDashboard from "./student/pages/StudentDashboard";
import StudentLogin from "./student/pages/StudentLogin";
import StudentOtp from "./student/pages/StudentOtp";
import StudentRegister from "./student/pages/StudentRegister";
import StudentForgotPassword from "./student/pages/StudentForgotPassword";
import StudentPapers from "./student/pages/StudentPapers";
import StudentPayments from "./student/pages/StudentPayments";
import StudentProfile from "./student/pages/StudentProfile";
import StudentTutes from "./student/pages/StudentTutes";
import AdminLayout from "./layouts/AdminLayout";
import Announcements from "./pages/Announcements";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import MonthlyPayments from "./pages/MonthlyPayments";
import Papers from "./pages/Papers";
import Settings from "./pages/Settings";
import Students from "./pages/Students";
import Timetable from "./pages/Timetable";
import Tutes from "./pages/Tutes";
import ZoomLinks from "./pages/ZoomLinks";
import StudentHome from "./student/pages/StudentHome";
import GridOverlay from "./components/GridOverlay";
import ScrollReveal from "./components/ScrollReveal";
function GradeRedirect() {
  const { gradeNumber } = useParams();
  return <Navigate to={`/students?grade=${encodeURIComponent(gradeNumber)}`} replace />;
}

function RequireAdmin() {
  const signedIn = sessionStorage.getItem("lms-admin") === "true";
  return signedIn ? <AdminLayout /> : <Navigate to="/login" replace />;
}
export default function App() {
  return (
    <>
      <ScrollReveal />
      <GridOverlay />
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAdmin />}>
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Grades merged into Students: old links land on the matching grade. */}
        <Route path="/grades" element={<Navigate to="/students" replace />} />
        <Route path="/grades/:gradeNumber" element={<GradeRedirect />} />
        <Route path="/students" element={<Students />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/zoom-links" element={<ZoomLinks />} />
        <Route path="/tutes" element={<Tutes />} />
        <Route path="/papers" element={<Papers />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/payments" element={<MonthlyPayments />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="/student" element={<StudentHome />} />
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/otp" element={<StudentOtp />} />
      <Route path="/student/register" element={<StudentRegister />} />
      <Route path="/student/forgot-password" element={<StudentForgotPassword />} />

      <Route element={<RequiredStudent />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route path="teacher" element={<StudentHome embedded />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="classes" element={<StudentClasses />} />
          <Route path="tutes" element={<StudentTutes />} />
          <Route path="papers" element={<StudentPapers />} />
          <Route path="courses" element={<StudentCourses />} />
          <Route path="courses/:courseId" element={<StudentCoursePlayer />} />
          <Route path="payments" element={<StudentPayments />} />
          <Route path="profile" element={<StudentProfile />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
    </>
  );
}
