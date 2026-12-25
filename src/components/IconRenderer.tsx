import type { ComponentType, SVGAttributes, SVGProps } from "react";

export type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;


interface IconRendererProps extends SVGAttributes<SVGElement> {
    IconComponent: SvgComponent
}

export function IconRenderer({ IconComponent, ...rest }: IconRendererProps) {
    return <IconComponent {...rest} />
}