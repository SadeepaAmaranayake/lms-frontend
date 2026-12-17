import { Plus } from "lucide-react";
import { useLocation } from "react-router";
import { adminIndex } from "../data/adminNav";
import { YEAR, pad } from "@/lib/format";
import WorkspaceHeader from "./WorkspaceHeader";

export default function PageHeader({ index, eyebrow, title, description, action, onAction, meta }) {
  const { pathname } = useLocation();

  return (
    <WorkspaceHeader
      index={index ?? adminIndex(pathname)}
      eyebrow={eyebrow}
      title={title}
      description={description}
      meta={meta ?? `${pad(new Date().getMonth() + 1)} / ${YEAR}`}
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
