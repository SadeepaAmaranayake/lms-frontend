export const adminNav = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/grades", label: "Grades 6–13" },
  { to: "/students", label: "Students" },
  { to: "/timetable", label: "Timetable" },
  { to: "/zoom-links", label: "Zoom Links" },
  { to: "/tutes", label: "Tutes" },
  { to: "/papers", label: "Papers" },
  { to: "/courses", label: "Courses" },
  { to: "/payments", label: "Monthly Payments" },
  { to: "/announcements", label: "Announcements" },
  { to: "/settings", label: "Settings" },
];

export function adminIndex(pathname) {
  const position = adminNav.findIndex(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
  return position === -1 ? "" : String(position + 1).padStart(2, "0");
}
