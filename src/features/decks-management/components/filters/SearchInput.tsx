import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { Input } from "@/shared/ui/base-components/input";
import { reatomComponent } from "@reatom/react";
import { Search } from "lucide-react";

export const SearchInput = reatomComponent(function SearchInput() {
	const { filters, updateFilters } = useDecksStore();
	return (
		<Input
			value={filters().search}
				onChange={(event) => updateFilters({ search: event.target.value })}
			placeholder="Search decks..."
			leftIcon={<Search />}
		/>
	);
});
