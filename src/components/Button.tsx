import { cva, type VariantProps } from "class-variance-authority";
import { Link, type LinkProps } from "react-router";
import type { SvgComponent } from "./IconRenderer";
import { IconRenderer } from "./IconRenderer";

const button = cva(
	"py-2 rounded-xl cursor-pointer text-sm text-center font-bold h-9 transition duration-150 ease-in-out",
	{
		variants: {
			iconOnly: {
				false: "px-4",
				true: "px-2",
			},
            fullWidth: {
                false: "max-w-max",
                true: "w-full",
            },
			variant: {
				accent:
					"bg-(--color-accent) hover:bg-(--color-accent-hover) active:bg-(--color-accent-active)",
				secondary:
					"bg-(--color-secondary) hover:bg-(--color-secondary-hover) active:bg-(--color-secondary-active)",
				danger: "bg-red-700 hover:bg-red-800 active:bg-red-900",
			},
		},
		defaultVariants: {
			iconOnly: false,
			variant: "accent",
		},
	},
);

interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof button> {
	children: React.ReactNode;
}

export function Button({ children, className, ...props }: ButtonProps) {
	const { iconOnly, variant, fullWidth, ...rest } = props;

	return (
		<button
			type="button"
			className={button({ iconOnly, variant, fullWidth, className })}
			{...rest}
		>
			{children}
		</button>
	);
}

interface IconButtonProps extends Omit<ButtonProps, "children"> {
	children?: React.ReactNode;
	IconComponent: SvgComponent;
}

export function IconButton({ IconComponent, children, ...props }: IconButtonProps) {
	return (
        <Button
            className="flex gap-2"
            iconOnly={children === undefined}
            {...props}
        >
            <IconRenderer
                IconComponent={IconComponent}
                className="h-full w-auto aspect-square"
            />
            {children}
        </Button>
    );
}

interface LinkButtonProps
	extends LinkProps,
		React.AnchorHTMLAttributes<HTMLAnchorElement>,
		VariantProps<typeof button> {}

export function LinkButton({
	
	children,
	
	...rest
}: LinkButtonProps) {
    const { iconOnly, variant, className, ...props } = rest;
	return (
		<Link className={button({ iconOnly, variant, className })} {...props}>
			{children}
		</Link>
	);
}

interface LinkIconButtonProps extends LinkButtonProps {
    children?: React.ReactNode;
    IconComponent: SvgComponent;
}

export function LinkIconButton({
	IconComponent,
	children,
	...props
}: LinkIconButtonProps) {
	return (
        <LinkButton
            className="flex gap-2"
            iconOnly={children === undefined}
            {...props}
        >
            <IconRenderer
                IconComponent={IconComponent}
                className="h-full w-auto aspect-square"
            />
            {children}
        </LinkButton>
    );
}
