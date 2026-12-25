import GithubIcon from "@assets/GithubIcon.svg?react";
import MeIcon from "@assets/MeIcon.svg?react";
import { LinkButton, LinkIconButton } from "@components/Button";
import { Card } from "@components/Card";
import { IconRenderer } from "@components/IconRenderer";
import { ViewTransition } from "react";
import { Link, Outlet } from "react-router";

export function Layout() {
    return (
        <>
            <Card className="sticky top-0 flex flex-row m-2 items-center justify-between">
                <Link to="/" className="flex flex-row items-center gap-2">
                    <IconRenderer className="max-h-9 w-auto aspect-square rounded-full" IconComponent={MeIcon} />
                    <h1 className="text-3xl font-extrabold">tralwdwd</h1>
                </Link>
                <div className="flex flex-row gap-2">
                    <LinkButton variant="secondary" to="/projects">
                        Projects
                    </LinkButton>
                    <LinkIconButton
                        variant="secondary"
                        to="https://github.com/tralwdwd"
                        IconComponent={GithubIcon}
                    />
                </div>
            </Card>
            <ViewTransition>
                <Outlet />
            </ViewTransition>
        </>
    );
}