export interface TypographyProps {
	as?: React.ElementType;
	variant?: "title" | "subtitle" | "paragraph" | "description";
	children: React.ReactNode;
	className?: string;
}
