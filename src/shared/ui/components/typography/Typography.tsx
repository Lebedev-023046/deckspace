import { cn } from "@/shared/lib/utils";
import { createElement } from "react";
import type { TypographyProps } from "./types";
import { getDefaultTag, typographyVariants } from "./variants";

export function Typography({
	as,
	variant,
	className,
	children,
}: TypographyProps) {
	return createElement(
		as ?? getDefaultTag(variant),
		{
			className: cn(typographyVariants[variant ?? "paragraph"], className),
		},
		children,
	);
}
