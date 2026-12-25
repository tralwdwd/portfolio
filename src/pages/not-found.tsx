import { LinkButton } from "@components/Button";
import { Card } from "@components/Card";
import { Page } from "@components/Page";

export function NotFoundPage() {
    return (
        <Page>
            <Card className="max-w-lg flex flex-col gap-2 items-center text-center">
                <h1 className="text-3xl font-bold">404</h1>
                <h3 className="text-xl font-semibold">The page you are looking for does not exist.</h3>
                <LinkButton
                    to="/"
                    variant="danger"
                >
                    Go Home
                </LinkButton>
            </Card>
        </Page>
    );
}