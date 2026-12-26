"use client";

import { useEffect, useState } from "react";

type Project = {
  title: string;
  category?: string;
  summary?: string;
  detail?: string;
  image?: string | null;
};

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveProject(null);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <div className="project-grid">
        {projects.map((project, index) => (
          <button
            className="project-card"
            type="button"
            key={project.title}
            onClick={() => setActiveProject(project)}
            aria-label={`Open ${project.title} project`}
          >
            <div className="project-image">
              {project.image
                ? <img src={project.image} alt={project.title} />
                : <span>{String(index + 1).padStart(2, "0")}</span>}
            </div>
            <div className="project-copy">
              <p>{project.category || "Selected work"}</p>
              <h3>{project.title}</h3>
              <span>{project.summary || project.detail}</span>
            </div>
          </button>
        ))}
      </div>

      {activeProject && (
        <div className="project-modal-backdrop" onMouseDown={() => setActiveProject(null)}>
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="project-modal-close"
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project"
            >
              ×
            </button>
            {activeProject.image && (
              <img className="project-modal-image" src={activeProject.image} alt={activeProject.title} />
            )}
            <div className="project-modal-copy">
              <p>{activeProject.category || "Selected work"}</p>
              <h2 id="project-modal-title">{activeProject.title}</h2>
              <span>{activeProject.summary || activeProject.detail}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
