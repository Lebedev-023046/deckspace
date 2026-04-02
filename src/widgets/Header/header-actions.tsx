import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/button";
import { SearchBar } from "@/shared/ui/search-bar/search-bar";
import { Link } from "react-router-dom";

const { path, title } = ROUTES.AUTH.SIGN_IN;

export function HeaderActions() {
	return (
		<div className="flex gap-2">
			<Button asChild className="cursor-pointer" size="lg">
				<Link to={path}>{title}</Link>
			</Button>
			<SearchBar expandable />
		</div>
	);
}
