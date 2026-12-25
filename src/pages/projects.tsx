import { Page } from "@components/Page";
import { ProjectCard } from "@components/ProjectCard";
import { ContentUtils } from "@utils";

export function ProjectsPage() {
    const projects = ContentUtils.listProjects();

    return (
        <Page heading="Projects">
            <div className="flex flex-row flex-wrap justify-center">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Page>
    );
}