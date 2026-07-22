import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { Show } from "@/shared/ui/components/show";
import { reatomComponent } from "@reatom/react";
import { Link } from "react-router-dom";
import { HeaderLayout } from "./header-layout";
import { HeaderNavbar } from "./header-navbar";
import { useHeaderFacade } from "./use-header-facade";

const { path: authPath, title: authTitle } = ROUTES.AUTH.SIGN_IN;
const { path: myDesksPath, scope: myDesksScope } = ROUTES.MY_DESKS;

export const Header = reatomComponent(function Header() {
	const { isAuthenticated, handleLogout, getRoutes } = useHeaderFacade();

	return (
		<HeaderLayout
			logoSlot={
				<h1 className="text-secondary text-2xl font-bold">
					<Link
						to={{
							pathname: myDesksPath,
							search: `?scope=${myDesksScope}&page=1`,
						}}
					>
						Deckspace
					</Link>
				</h1>
			}
			navbarSlot={<HeaderNavbar routes={getRoutes()} />}
			actionsSlot={
				<div className="flex gap-2">
					<Show
						when={isAuthenticated}
						fallback={
							<Button asChild className="cursor-pointer" size="lg">
								<Link to={authPath}>{authTitle}</Link>
							</Button>
						}
					>
						<Button onClick={handleLogout} size="lg">
							logout
						</Button>
					</Show>
				</div>
			}
		/>
	);
});
