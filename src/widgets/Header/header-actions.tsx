import { Button } from "@/shared/ui/button";
import { SearchBar } from "@/shared/ui/search-bar";

export function HeaderActions() {
	return (
		<div className="flex gap-2">
			<Button className="cursor-pointer" size="lg">
				Войти
			</Button>
			<SearchBar />
		</div>
	);
}
