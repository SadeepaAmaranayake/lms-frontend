import { useLocation } from "react-router";
import WorkspaceHeader from "../../components/WorkspaceHeader";
import { studentIndex } from "../data/studentNav";

/** Student pages share the admin WorkspaceHeader; the index comes from the nav order. */
export default function StudentPageHeader({ eyebrow, title, description, aside, action, children }) {
  const { pathname } = useLocation();

  return (
    <WorkspaceHeader
      index={studentIndex(pathname)}
      eyebrow={eyebrow}
      title={title}
      description={description}
      meta={aside}
      action={action}
    >
      {children}
    </WorkspaceHeader>
  );
}
