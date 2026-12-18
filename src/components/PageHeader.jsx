import { Plus } from "lucide-react";
import WorkspaceHeader from "./WorkspaceHeader";

export default function PageHeader({ eyebrow, title, description, action, onAction, meta }) {

  return (
    <WorkspaceHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      meta={meta}
      action={
        action && (
          <button type="button" onClick={onAction} className="btn">
            <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
            {action}
          </button>
        )
      }
    />
  );
}
