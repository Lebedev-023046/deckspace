import type { Route } from "@/shared/routes";
import { NavLink } from "react-router-dom";

export function HeaderNavbar({ routes }: { routes: Route[] }) {
	return (
		<nav className="flex gap-4">
			{routes.map((route) => (
				<NavLink key={route.path} to={route.path}>
					{route.title}
				</NavLink>
			))}
		</nav>
	);
}
