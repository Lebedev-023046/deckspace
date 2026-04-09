import {
	DeckModel,
	type VisibilityFilter,
} from "@/entities/deck/model/deck.model";
import { useDecksStore } from "@/entities/deck/store/decks.provider";
import { Select } from "@/shared/ui/components/select";
import { reatomComponent } from "@reatom/react";

export const VisibilitySelect = reatomComponent(() => {
	const { filters } = useDecksStore();
	const visibilityOptions = DeckModel.getVisibilityOptions();

	const value = visibilityOptions.find(
		(option) => option.value === filters().visibility,
	);

	return (
		<Select
			value={value}
			onChange={(selected) =>
				filters.set({
					...filters(),
					visibility: selected?.value as VisibilityFilter,
				})
			}
			placeholder="Select visibility"
			options={visibilityOptions}
		/>
	);
});
