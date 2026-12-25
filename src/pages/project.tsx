import { Page } from "@components/Page";
import { ProjectContent } from "@components/ProjectContent";
import { ContentUtils } from "@utils";
import { type LoaderFunctionArgs, useLoaderData } from "react-router";

export function projectLoader({ params }: LoaderFunctionArgs) {
    const { id } = params;
    const project = ContentUtils.getProject(id!);

    if (!project)
        return new Response("Project not found.", { status: 404 });

    return project;
}

export function ProjectPage() {
	const project = useLoaderData<typeof projectLoader>();
    
	return (
		<Page heading={project.name}>
			<ProjectContent project={project} />
		</Page>
	);
}
