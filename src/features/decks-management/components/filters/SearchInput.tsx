import { useDecksStore } from "@/entities/deck/store/decks.provider";
import { Input } from "@/shared/ui/base-components/input";
import { reatomComponent } from "@reatom/react";
import { Search } from "lucide-react";

export const SearchInput = reatomComponent(() => {
	const { filters } = useDecksStore();
	return (
		<Input
			value={filters().search}
			onChange={(e) => filters.set({ ...filters(), search: e.target.value })}
			placeholder="Search decks..."
			className="w-[18rem] max-w-100"
			leftIcon={<Search />}
		/>
	);
});
