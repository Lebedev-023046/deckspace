import { getNavRoutes } from "@/shared/routes";
import { HeaderActions } from "./header-actions";
import { HeaderLayout } from "./header-layout";
import { HeaderNavbar } from "./header-navbar";

export function Header() {
	return (
		<HeaderLayout
			logoSlot={<h1 className="text-2xl text-bold">Deckspace</h1>}
			navbarSlot={<HeaderNavbar routes={getNavRoutes()} />}
			actionsSlot={<HeaderActions />}
		/>
	);
}
