import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { SearchBar } from "@/shared/ui/components/search-bar";
import { Show } from "@/shared/ui/components/show";
import { reatomComponent } from "@reatom/react";
import { Link } from "react-router-dom";
import { HeaderLayout } from "./header-layout";
import { HeaderNavbar } from "./header-navbar";
import { useHeaderFacade } from "./use-header-facade";

const { path, title } = ROUTES.AUTH.SIGN_IN;

export const Header = reatomComponent(() => {
	const { isAuthenticated, handleLogout, getRoutes } = useHeaderFacade();

	return (
		<HeaderLayout
			logoSlot={
				<h1 className="text-secondary text-2xl font-bold">
					<Link to={ROUTES.MY_DESKS.path}>Deckspace</Link>
				</h1>
			}
			navbarSlot={<HeaderNavbar routes={getRoutes()} />}
			actionsSlot={
				<div className="flex gap-2">
					<Show
						when={isAuthenticated}
						fallback={
							<Button asChild className="cursor-pointer" size="lg">
								<Link to={path}>{title}</Link>
							</Button>
						}
					>
						<SearchBar expandable />
						<Button onClick={handleLogout} size="lg">
							logout
						</Button>
					</Show>
				</div>
			}
		/>
	);
});
