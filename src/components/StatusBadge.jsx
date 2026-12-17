import { Tag } from "./editorial";

const TONE_BY_STATUS = {
  paid: "success",
  published: "success",
  active: "success",
  approved: "success",
  completed: "success",
  pending: "warning",
  pending_review: "warning",
  scheduled: "warning",
  processing: "warning",
  unpaid: "danger",
  rejected: "danger",
  overdue: "danger",
  suspended: "danger",
  failed: "danger",
  free: "info",
  new: "info",
  live: "info",
  draft: "neutral",
  archived: "neutral",
};

export default function StatusBadge({ value }) {
  const key = String(value ?? "").trim().toLowerCase();
  return <Tag tone={TONE_BY_STATUS[key] ?? "neutral"}>{value}</Tag>;
}
