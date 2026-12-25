import {	
    type ErrorResponse,
	isRouteErrorResponse,
	useRouteError,

} from "react-router";
import { LinkButton } from "./Button";
import { Card } from "./Card";

function RouteError({ error }: { error: ErrorResponse }) {
	return (
        <>
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-3xl">{error.status}</h1>
                <h2 className="font-semibold text-2xl">{error.statusText}</h2>
                {error.data && <p>Details: {error.data}</p>}
            </div>
            <LinkButton variant="danger" to="/">
                Go Home
            </LinkButton>
        </>
    );
}

function GenericError({ error }: { error: unknown }) {
    return (
        <>
            <h1 className="font-bold text-3xl">Uh Oh.</h1>
            <h2 className="text-2xl">An error occured during rendering.</h2>
            <p>Error details: {error instanceof Error ? `${error.name}: ${error.message}` : String(error)}</p>
            <LinkButton variant="danger" to="/">Go Home</LinkButton>
        </>
    );
}

export function ErrorBoundary() {
	const error = useRouteError();

	return (
        <div>
            <Card className="flex flex-col items-center gap-2 text-center">
                {isRouteErrorResponse(error) ? (
                    <RouteError error={error} />
                ) : (
                    <GenericError error={error} />
                )}
            </Card>
        </div>
    );
}
