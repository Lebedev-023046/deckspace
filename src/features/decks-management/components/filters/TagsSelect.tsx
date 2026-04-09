import { DeckModel } from "@/entities/deck/model/deck.model";
import { useDecksStore } from "@/entities/deck/store/decks.provider";
import { Select } from "@/shared/ui/components/select";
import { reatomComponent } from "@reatom/react";

export const TagsSelect = reatomComponent(() => {
	const { filters, tagsResource } = useDecksStore();

	return (
		<Select
			isMulti
			isLoading={!tagsResource.ready()}
			options={DeckModel.getTagsOptions(tagsResource.data())}
			onChange={(selected) => {
				filters.set({
					...filters(),
					tagIds: selected?.map((tag) => tag.value),
				});
			}}
		/>
	);
});
