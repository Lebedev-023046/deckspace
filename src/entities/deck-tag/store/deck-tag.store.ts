import { computed, withAsyncData } from "@reatom/core";
import type { DeckTagService } from "../service/deck-tag.service";

export const createDeckTagStore = (deckTagService: DeckTagService) => {
	const tagsResource = computed(async () => {
		const tags = await deckTagService.getAllDeckTags();
		return tags;
	}).extend(withAsyncData({ initState: [] }));

	return { tagsResource };
};

export type DeckTagStore = ReturnType<typeof createDeckTagStore>;
