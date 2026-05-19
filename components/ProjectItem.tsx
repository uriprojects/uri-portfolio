import type { Project } from "@/data/projects";

interface ProjectItemProps {
  project: Project;
}

export default function ProjectItem({ project }: ProjectItemProps) {
  return (
    <li className="py-4 border-t border-[var(--border)] first:border-t-0" style={{ borderTopWidth: "0.5px" }}>
      <a
        href={project.url}
        className="font-bold text-[var(--green)] hover:underline font-mono"
        target={project.url === "#" ? undefined : "_blank"}
        rel={project.url === "#" ? undefined : "noopener noreferrer"}
      >
        {project.name}
      </a>
      <p className="text-sm text-[var(--muted)] mt-1">{project.tagline}</p>
    </li>
  );
}
