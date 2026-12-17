import StudentPageHeader from "../components/StudentPageHeader";

export default function StudentPlaceholder({ title }) {
  return (
    <div>
      <StudentPageHeader eyebrow="Soon" title={title} />
      <p className="border-t border-border pt-4 text-muted-foreground">This page will be built in the next stage.</p>
    </div>
  );
}
