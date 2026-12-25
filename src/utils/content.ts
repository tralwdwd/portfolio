import { allProjects } from "content-collections";

export function getProject(id: string) {
    return allProjects.find(project => project.id === id);
}

export function listProjects() {
    return allProjects;
}