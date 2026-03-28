import { ReactNode } from "react";

const ProjectCard = ({ children }: { children: ReactNode }) => {
  return (
    <div className="snap-start shrink-0 w-72 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-ambient flex flex-col">
      {children}
    </div>
  );
};

export default ProjectCard;
