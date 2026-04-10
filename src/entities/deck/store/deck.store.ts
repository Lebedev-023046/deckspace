import {
	action,
	atom,
	computed,
	sleep,
	withAsync,
	withAsyncData,
	wrap,
} from "@reatom/core";
import type { SortByFilter, VisibilityFilter } from "../model/deck.model";
import type {
	CreateDeckPayload,
	UpdateDeckPayload,
} from "../repository/deck.types";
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

	const createDeck = action(async (deckPayload: CreateDeckPayload) => {
		const deck = await deckService.createDeck(deckPayload);
		decksResource.data.set((prev) => [deck, ...prev]);
	}).extend(withAsync());

	const updateDeck = action(async (deck: UpdateDeckPayload) => {
		console.log({ deck });
		const updatedDeck = await deckService.updateDeck(deck);

		decksResource.data.set((prev) =>
			prev.map((d) => (d.id === deck.id ? updatedDeck : d)),
		);
	}).extend(withAsync());

	const deleteDeck = action(async (id: string) => {
		await deckService.deleteDeck(id);
		decksResource.data.set((prev) => prev.filter((deck) => deck.id !== id));
	}).extend(withAsync());

	return { filters, decksResource, createDeck, updateDeck, deleteDeck };
};

export type DecksStore = ReturnType<typeof createDecksStore>;
