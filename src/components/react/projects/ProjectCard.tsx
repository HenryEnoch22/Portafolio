import type { Project } from "../../../data/projects";
import { useLanguage } from "../../../i18n/store";

interface ProjectCardProps {
    project: Project;
    onOpen: (project: Project) => void;
}

export default function ProjectCard({
    project,
    onOpen
}: ProjectCardProps) {
    const { t } = useLanguage();
    const copy = t.projects[project.translationKey];
    return (
        <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
            className="project-card"
        >

            <div className="flex items-center gap-4 mb-3">

                <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    className="project-card-logo"
                />

                <div>
                    <h3 className="text-xl font-bold">
                        {copy.name}
                    </h3>

                    <p className="project-card-role">
                        {copy.role}
                    </p>
                </div>

            </div>

            <p className="project-card-description line-clamp-3">
                {copy.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2">

                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="project-card-tech"
                    >
                        {tech}
                    </span>
                ))}

            </div>
        </button>
    );
}
