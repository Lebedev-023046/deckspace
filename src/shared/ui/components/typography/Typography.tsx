import { cn } from "@/shared/lib/utils";
import type { TypographyProps } from "./types";
import { getDefaultTag, typographyVariants } from "./variants";

export function Typography({
	as,
	variant,
	className,
	children,
}: TypographyProps) {
	const Component = as ?? getDefaultTag(variant);
	return (
		<Component
			className={cn(typographyVariants[variant ?? "paragraph"], className)}
		>
			{children}
		</Component>
	);
}
