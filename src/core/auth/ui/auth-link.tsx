import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

type AuthLinkProps = {
	to: string;
	text: ReactNode;
	linkText: string;
};

export const AuthLink = ({ to, text, linkText }: AuthLinkProps) => {
	return (
		<p className="mt-2 text-center text-sm text-muted-foreground">
			{text}{" "}
			<NavLink to={to} className="text-primary underline hover:text-primary/80">
				{linkText}
			</NavLink>
		</p>
	);
};
