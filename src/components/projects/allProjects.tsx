import { useState } from "react";
import INFO from "../../data/user";
import Project from "./project";

const AllProjects = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="flex flex-wrap items-stretch py-[30px] -mx-[35px]">
      {INFO.projects.map((project, index) => (
        <div
          className="w-full sm:w-1/2 md:w-1/3 box-border p-[10px]"
          key={index}
        >
          <Project
            logo={project.logo}
            title={project.title}
            description={project.description}
            linkText={project.linkText}
            link={project.link}
            linkImage={project.linkImage}
            private={"private" in project ? project.private : false}
            expanded={expanded === index}
            onToggle={() => setExpanded(expanded === index ? null : index)}
          />
        </div>
      ))}
    </div>
  );
};

export default AllProjects;
