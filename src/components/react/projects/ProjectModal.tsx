import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../../../data/projects";
import { useLanguage } from "../../../i18n/store";

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const { t } = useLanguage();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (project && dialog && !dialog.open) dialog.showModal();
    }, [project]);

    if (!project) return null;

    const copy = t.projects[project.translationKey];

    return createPortal(
        <dialog
            ref={dialogRef}
            className="project-dialog"
            aria-labelledby="project-dialog-title"
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
        >
            <div className="project-dialog-layout">
                <header className="project-dialog-header">
                    <img src={project.logo} alt="" width="56" height="56" />
                    <div>
                        <h2 id="project-dialog-title">{copy.name}</h2>
                        <p>{copy.role}</p>
                    </div>
                    <button
                        type="button"
                        className="project-dialog-close"
                        aria-label={t.projects.closeDetails}
                        onClick={() => dialogRef.current?.close()}
                    >
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </header>

                <div className="project-dialog-body">
                    <div className="project-dialog-overview">
                        <section>
                            <h3>{t.projects.modalDescription}</h3>
                            <p className="project-dialog-description">{copy.description}</p>
                        </section>
                        <section className="project-dialog-tech">
                            <h3>{t.projects.technologies}</h3>
                            <ul>
                                {project.technologies.map((technology) => (
                                    <li key={technology}>{technology}</li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <section>
                        <h3>{t.projects.features}</h3>
                        <ul className="project-dialog-features">
                            {copy.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                            ))}
                        </ul>
                    </section>

                    {project.images.length > 0 && (
                        <section>
                            <h3>{t.projects.screenshots}</h3>
                            <div className="project-dialog-gallery">
                                {project.images.map((image, index) => (
                                    <img
                                        key={image}
                                        src={image}
                                        alt={`${copy.name} · ${t.projects.screenshots} ${index + 1}`}
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {(project.github || project.demo) && (
                        <div className="flex flex-wrap gap-3">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="action project-dialog-link">
                                    <i className="fa-brands fa-github" aria-hidden="true"></i>
                                    GitHub
                                </a>
                            )}
                            {project.demo && (
                                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="action action-primary">
                                    Demo
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </dialog>,
        document.body
    );
}
