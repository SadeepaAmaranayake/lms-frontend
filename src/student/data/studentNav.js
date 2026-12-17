export const studentNav = [
  { to: "/student/teacher", labelKey: "aboutTeacher" },
  { to: "/student/dashboard", labelKey: "dashboard" },
  { to: "/student/classes", labelKey: "classes" },
  { to: "/student/tutes", labelKey: "tutes" },
  { to: "/student/papers", labelKey: "papers" },
  { to: "/student/courses", labelKey: "courses" },
  { to: "/student/payments", labelKey: "payments" },
  { to: "/student/profile", labelKey: "profile" },
];

export function studentIndex(pathname) {
  const position = studentNav.findIndex((item) => pathname === item.to);
  return position === -1 ? "" : String(position + 1).padStart(2, "0");
}
