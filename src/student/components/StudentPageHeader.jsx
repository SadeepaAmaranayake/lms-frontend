import { useLocation } from "react-router";
import { PageIntro } from "../../components/editorial";
import { studentIndex } from "../data/studentNav";

export default function StudentPageHeader({ eyebrow, title, description, aside }) {
  const { pathname } = useLocation();

  return (
    <PageIntro
      index={studentIndex(pathname)}
      eyebrow={eyebrow}
      title={title}
      description={description}
      aside={aside}
    />
  );
}
