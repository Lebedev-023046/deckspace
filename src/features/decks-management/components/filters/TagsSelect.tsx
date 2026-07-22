import { DeckTagModel } from "@/entities/deck-tag/model/deck-tag.model";
import { useDeckTagStore } from "@/entities/deck-tag/store/deck-tag.provider";
import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { Select } from "@/shared/ui/components/select";
import { reatomComponent } from "@reatom/react";

export const TagsSelect = reatomComponent(function TagsSelect() {
	const { filters } = useDecksStore();
	const { tagsResource } = useDeckTagStore();

	return (
		<Select
			placeholder="Select tags"
			isMulti
			isLoading={!tagsResource.ready()}
			options={DeckTagModel.getTagsOptions(tagsResource.data())}
			onChange={(selected) => {
				filters.set({
					...filters(),
					tagIds: selected?.map((tag) => tag.value),
				});
			}}
		/>
	);
});
