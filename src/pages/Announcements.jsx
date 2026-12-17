import ResourcePage from "./ResourcePage";
import { announcements } from "../data/mockData";
import { publicationOptions, validateDate } from "../data/formOptions";

// One list feeds both the form and the filter, so every audience a notice
// can be created for can also be filtered.
const audienceOptions = ["All grades", "Grades 6-9", "Grades 10-11", "Grades 12-13", "Grade 10"].map(
  (audience) => ({ value: audience, label: audience }),
);

const announcementFilters = [
  {
    key: "audience",
    label: "Audience",
    options: audienceOptions,
  },
];

const columns = [
  { key: "title", label: "Announcement" },
  { key: "audience", label: "Audience" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status", badge: true },
];

const fields = [
  { key: "title", label: "Title", required: true, fullWidth: true },
  { key: "audience", label: "Audience", type: "select", required: true, options: audienceOptions },
  { key: "date", label: "Date", required: true, placeholder: "15 Sep 2026", validate: validateDate },
  {
    key: "status",
    label: "Status",
    type: "select",
    required: true,
    defaultValue: "Draft",
    options: publicationOptions,
  },
  { key: "body", label: "Notice details", multiline: true, fullWidth: true },
];

export default function Announcements() {
  return (
    <ResourcePage
      eyebrow="Communication"
      title="Announcements"
      description="Prepare notices for one grade, several grades, or everyone."
      action="New announcement"
      columns={columns}
      rows={announcements}
      fields={fields}
      searchKeys={["title"]}
      searchPlaceholder="Search announcements..."
      filters={announcementFilters}
      pageSize={5}
    />
  );
}
