import GithubIcon from "@assets/GithubIcon.svg?react";
import type { Project } from "content-collections";
import { LinkIconButton } from "./Button";

interface ProjectContentProps {
    project: Project;
}

export function ProjectContent({ project }: ProjectContentProps) {
    return (
        <>
            <LinkIconButton to={project.source} IconComponent={GithubIcon}>
                Source
            </LinkIconButton>
            <div
                // biome-ignore lint/security/noDangerouslySetInnerHtml: safe html generated from the markdown
                dangerouslySetInnerHTML={{ __html: project.html }}
                className="prose dark:prose-invert"
            />
        </>
    );
}
