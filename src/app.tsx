import { ErrorBoundary } from "@components/ErrorBoundary";
import { HomePage } from "@pages/home";
import { Layout } from "@pages/layout";
import { NotFoundPage } from "@pages/not-found";
import { ProjectPage, projectLoader } from "@pages/project";
import { ProjectsPage } from "@pages/projects";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
    {
        Component: Layout,
        path: "*",
        children: [
            {
                ErrorBoundary,
                children: [
                    {
                        index: true,
                        Component: HomePage,
                    },
                    {
                        path: "projects",
                        Component: ProjectsPage,
                    },
                    {
                        path: "project/:id",
                        loader: projectLoader,
                        Component: ProjectPage,
                    },
                    {
                        path: "*",
                        Component: NotFoundPage,
                    },
                ],
            },
        ],
    },
]);

export function App() {
	return <RouterProvider router={router} />;
}
