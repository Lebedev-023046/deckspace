import { DeckModel, type SortByFilter } from "@/entities/deck/model/deck.model";
import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { Select } from "@/shared/ui/components/select";
import { reatomComponent } from "@reatom/react";

export const SortBySelect = reatomComponent(function SortBySelect() {
	const { filters } = useDecksStore();
	const sortOptions = DeckModel.getOrderOptions();

	return (
		<Select
			value={sortOptions.find((option) => option.value === filters().sortBy)}
			onChange={(selected) =>
				filters.set({
					...filters(),
					sortBy: selected?.value as SortByFilter,
				})
			}
			placeholder="Select sort order"
			options={sortOptions}
		/>
	);
});
