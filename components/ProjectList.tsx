import { projects } from "@/data/projects";
import ProjectItem from "./ProjectItem";

export default function ProjectList() {
  return (
    <ul className="border-b border-[var(--border)]" style={{ borderBottomWidth: "0.5px" }}>
      {projects.map((project) => (
        <ProjectItem key={project.name} project={project} />
      ))}
    </ul>
  );
}
