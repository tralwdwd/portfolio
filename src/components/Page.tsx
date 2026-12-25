import clsx from "clsx";

interface PageProps {
    heading?: string;
    children: React.ReactNode;
    className?: string;
}

export function Page({ heading, children, className }: PageProps) {
    return (
        <div className={clsx("flex flex-col items-center gap-2", className)}>
            {heading ? (
                <h1 className="text-4xl font-bold">{heading}</h1>
            ) : null}
            {children}
        </div>
    );
}