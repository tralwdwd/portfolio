import GithubIcon from "@assets/GithubIcon.svg?react";
import type { Project } from "content-collections";
import { LinkButton, LinkIconButton } from "./Button";
import { Card } from "./Card";

interface ProjectCardProps {
	project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
	return (
		<Card className="flex flex-col gap-4 w-lg justify-around">
			<h2 className="text-2xl font-semibold">{project.name}</h2>
			<p>{project.description}</p>
            <div className="flex flex-row gap-2 justify-end">
				<LinkButton to={`/project/${project.id}`}>Read More</LinkButton>
                <LinkIconButton
                    to={project.source}
                    IconComponent={GithubIcon}
                >
                    Source
                </LinkIconButton>
			</div>
		</Card>
	);
}
