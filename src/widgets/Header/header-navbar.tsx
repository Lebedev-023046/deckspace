import type { NavRoute } from "@/shared/routes";
import { NavLink, useSearchParams } from "react-router-dom";

export function HeaderNavbar({ routes }: { routes: NavRoute[] }) {
	const [searchParams] = useSearchParams();
	const currentScope = searchParams.get("scope");
	const activeScope = currentScope;

	return (
		<nav className="flex gap-4">
			{routes.map((route) => {
				const isActive = activeScope === route.scope;
				return (
					<NavLink
						key={route.scope}
						to={{
							pathname: route.path,
							search: `?scope=${route.scope}&page=1`,
						}}
						className={isActive ? "text-white font-medium" : "text-gray-300"}
					>
						{route.title}
					</NavLink>
				);
			})}
		</nav>
	);
}
