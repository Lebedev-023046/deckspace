import { Link } from "react-router-dom";

export function HeaderNavbar() {
	return (
		<nav className="flex gap-4">
			<Link to="/?heroes">Герои</Link>
			<Link to="/?episodes">Эпизоды</Link>
			<Link to="/?locations">Локации</Link>
		</nav>
	);
}
