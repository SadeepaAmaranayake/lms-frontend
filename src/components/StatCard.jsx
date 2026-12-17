import { Figure } from "./editorial";

export default function StatCard({ label, value, note, delay = 0 }) {
  return <Figure label={label} value={value} note={note} delay={delay} />;
}
