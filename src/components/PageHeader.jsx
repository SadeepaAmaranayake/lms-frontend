import { ArrowRight } from "lucide-react";
import { useLocation } from "react-router";
import { adminIndex } from "../data/adminNav";
import { PageIntro } from "./editorial";

export default function PageHeader({ index, eyebrow, title, description, action, onAction }) {
  const { pathname } = useLocation();

  return (
    <PageIntro
      index={index ?? adminIndex(pathname)}
      eyebrow={eyebrow}
      title={title}
      description={description}
      action={
        action && (
          <button type="button" onClick={onAction} className="btn self-start">
            {action}
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        )
      }
    />
  );
}
