import type { TypographyProps } from "./types";

export function getDefaultTag(variant: TypographyProps["variant"]) {
	switch (variant) {
		case "title":
			return "h1";
		case "subtitle":
			return "h2";
		case "description":
		case "paragraph":
		default:
			return "p";
	}
}

export const typographyVariants = {
	title:
		"scroll-m-20 text-3xl font-extrabold tracking-tight text-balance lg:text-4xl",
	subtitle: "scroll-m-20 text-2xl font-semibold tracking-tight text-balance",
	paragraph: "leading-7 [&:not(:first-child)]:mt-6",
	description: "text-muted-foreground leading-6",
};
