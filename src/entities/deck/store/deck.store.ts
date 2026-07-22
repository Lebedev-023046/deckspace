import {
	action,
	atom,
	computed,
	sleep,
	withAsync,
	withAsyncData,
	withSearchParams,
	withTransaction,
	wrap,
} from "@reatom/core";
import type {
	ScopeFilter,
	SortByFilter,
	VisibilityFilter,
} from "../model/deck.model";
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
	const scope = atom<ScopeFilter>("my").extend(withSearchParams("scope"));
	const filters = atom<Filters>({
		search: "",
		tagIds: [],
		visibility: "all",
		sortBy: "newest",
	});

	const decksResource = computed(async () => {
		const { search, tagIds, visibility, sortBy } = filters();

		if (search) {
			await wrap(sleep(300));
		}

		const decks = await wrap(
			deckService.getDecks({
				scope: scope(),
				tagIds,
				visibility,
				sortBy,
				search,
			}),
		);

		return decks;
	}).extend(withAsyncData({ initState: [] }));

	const createDeck = action(async (deckPayload: CreateDeckPayload) => {
		const deck = await deckService.createDeck(deckPayload);
		decksResource.data.set((prev) => [deck, ...prev]);
	}).extend(withAsync());

	const updateDeck = action(async (deck: UpdateDeckPayload) => {
		const updatedDeck = await deckService.updateDeck(deck);

		decksResource.data.set((prev) =>
			prev.map((d) => (d.id === deck.id ? updatedDeck : d)),
		);
	}).extend(withAsync());

	const toggleFavorite = action(async (id: string) => {
		const deck = await wrap(deckService.toggleFavorite(decksResource.data(), id));

		if (scope() === "favorites" && !deck.isFavorite()) {
			decksResource.data.set((prev) => prev.filter((item) => item.id !== id));
		}
	}).extend(withAsync(), withTransaction());

	const toggleDeckVisibility = action(async (id: string) => {
		await wrap(deckService.toggleDeckVisibility(decksResource.data(), id));
	}).extend(withAsync(), withTransaction());

	const deleteDeck = action(async (id: string) => {
		await deckService.deleteDeck(id);
		decksResource.data.set((prev) => prev.filter((deck) => deck.id !== id));
	}).extend(withAsync());

	return {
		scope,
		filters,
		decksResource,
		createDeck,
		updateDeck,
		toggleFavorite,
		toggleDeckVisibility,
		deleteDeck,
	};
};

export type DecksStore = ReturnType<typeof createDecksStore>;
