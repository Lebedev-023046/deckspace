import { useDecksStore } from "@/entities/deck/store/deck.provider";
import type { NavRoute } from "@/shared/routes";
import { NavLink, useSearchParams } from "react-router-dom";

export function HeaderNavbar({ routes }: { routes: NavRoute[] }) {
	const { scope } = useDecksStore();

	const [searchParams] = useSearchParams();
	const currentScope = searchParams.get("scope");

	return (
		<nav className="flex gap-4">
			{routes.map((route) => {
				const isActive = currentScope === route.scope;
				return (
					<NavLink
						key={route.scope}
						to={`${route.path}?scope=${route.scope}`}
						onClick={() => scope.set(route.scope)}
						className={isActive ? "text-white font-medium" : "text-gray-300"}
					>
						{route.title}
					</NavLink>
				);
			})}
		</nav>
	);
}
