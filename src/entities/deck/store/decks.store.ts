import { atom, computed, sleep, withAsyncData, wrap } from "@reatom/core";
import type { SortByFilter, VisibilityFilter } from "../model/deck.model";
import { DeckService } from "../service/deck.service";

interface Filters {
	search: string;
	tagIds: string[];
	visibility: VisibilityFilter;
	sortBy: SortByFilter;
}

export const createDecksStore = (deckService: DeckService) => {
	const filters = atom<Filters>({
		search: "",
		tagIds: [],
		visibility: "all",
		sortBy: "newest",
	});

	const decksResource = computed(async () => {
		const { search, sortBy, tagIds, visibility } = filters();

		if (search) {
			await wrap(sleep(300));
		}

		const decks = await deckService.getDecks({
			search,
			sortBy,
			tagIds,
			visibility,
		});

		return decks;
	}).extend(withAsyncData({ initState: [] }));

	const tagsResource = computed(async () => {
		const tags = await deckService.getAllDeckTags();
		return tags;
	}).extend(withAsyncData({ initState: [] }));

	return { filters, decksResource, tagsResource };
};

export type DecksStore = ReturnType<typeof createDecksStore>;
