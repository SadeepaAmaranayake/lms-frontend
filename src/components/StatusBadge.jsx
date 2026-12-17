import { Tag } from "./editorial";

const tones = {
  Paid: "ink",
  Published: "ink",
  Active: "ink",
  Pending: "hollow",
  Scheduled: "hollow",
  Draft: "hollow",
  Unpaid: "alert",
};

export default function StatusBadge({ value }) {
  return <Tag tone={tones[value] ?? "hollow"}>{value}</Tag>;
}
