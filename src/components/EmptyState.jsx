import { Meta } from "./editorial";

export default function EmptyState({
  title = "No records yet",
  description = "Create the first record to get started.",
}) {
  return (
    <div className="border-y border-border py-20">
      <Meta>00 — Empty</Meta>
      <h2 className="display mt-6 text-3xl md:text-4xl">{title}</h2>
      <p className="mt-4 max-w-md text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
