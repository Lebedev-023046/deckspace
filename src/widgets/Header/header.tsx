import { HeaderActions } from "./header-actions";
import { HeaderLayout } from "./header-layout";
import { HeaderNavbar } from "./header-navbar";

export function Header() {
	return (
		<HeaderLayout
			logoSlot={<img src="/logo.svg" alt="logo" />}
			navbarSlot={<HeaderNavbar />}
			actionsSlot={<HeaderActions />}
		/>
	);
}
