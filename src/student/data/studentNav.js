/** Primary study pages first; About Teacher sits in a separated secondary group. */
export const studentNav = [
  { to: "/student/dashboard", labelKey: "dashboard" },
  { to: "/student/classes", labelKey: "classes" },
  { to: "/student/tutes", labelKey: "tutes" },
  { to: "/student/papers", labelKey: "papers" },
  { to: "/student/courses", labelKey: "courses" },
  { to: "/student/payments", labelKey: "payments" },
  { to: "/student/profile", labelKey: "profile" },
  { to: "/student/teacher", labelKey: "aboutTeacher", secondary: true },
];

/** Five thumb-reachable mobile tabs; `icon` keys map to Lucide icons in StudentSidebar. */
export const studentBottomNav = [
  { to: "/student/dashboard", labelKey: "dashboard", icon: "dashboard" },
  { to: "/student/classes", labelKey: "classes", icon: "classes" },
  { to: "/student/tutes", labelKey: "tutes", icon: "tutes" },
  { to: "/student/courses", labelKey: "courses", icon: "courses" },
  { to: "/student/payments", labelKey: "payments", icon: "payments" },
];

/** "05" for /student/courses and any nested route such as /student/courses/course-001. */
export function studentIndex(pathname) {
  const position = studentNav.findIndex(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
  return position === -1 ? "" : String(position + 1).padStart(2, "0");
}
