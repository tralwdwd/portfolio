import clsx from "clsx";

interface CardProps 
    extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
    return (
        <div
            className={clsx(
                "bg-(--color-surface) m-2 p-4 rounded-xl",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );

}