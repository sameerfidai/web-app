import { projects } from "@/data/projects"

export default function Projects() {
  return (
    <div>
      {projects.map((project, idx) => (
        <div key={idx} className="mb-8">
          <p>{project.name}:</p>
          <ul className="list-inside mt-2 opacity-70">
            {project.description.map((desc, i) => (
              <li key={i}>{desc}</li>
            ))}
            <li>{project.tech.join(", ")}</li>
            <li>
              <a
                href={project.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-all duration-200"
              >
                {project.link.label}
              </a>
            </li>
          </ul>
        </div>
      ))}
    </div>
  );
}
