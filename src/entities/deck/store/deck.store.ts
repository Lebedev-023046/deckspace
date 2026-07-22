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

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 12;
export const DECK_PAGE_SIZES = [12, 24, 48] as const;

const parsePositiveInteger = (fallback: number) => (value?: string) => {
	const parsed = Number(value);
	return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const parseLimit = (value?: string) => {
	const parsed = parsePositiveInteger(DEFAULT_LIMIT)(value);
	return DECK_PAGE_SIZES.some((pageSize) => pageSize === parsed)
		? parsed
		: DEFAULT_LIMIT;
};

export const createDecksStore = (deckService: DeckService) => {
	const scope = atom<ScopeFilter>("my").extend(withSearchParams("scope"));
	const page = atom(DEFAULT_PAGE).extend(
		withSearchParams("page", {
			parse: parsePositiveInteger(DEFAULT_PAGE),
			serialize: (value) =>
				value === DEFAULT_PAGE ? undefined : String(value),
			replace: true,
		}),
	);
	const limit = atom(DEFAULT_LIMIT).extend(
		withSearchParams("limit", {
			parse: parseLimit,
			serialize: (value) =>
				value === DEFAULT_LIMIT ? undefined : String(value),
			replace: true,
		}),
	);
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
					page: page(),
					limit: limit(),
				}),
		);

		return decks;
		}).extend(
			withAsyncData({
				initState: {
					items: [],
					meta: {
						total: 0,
						page: DEFAULT_PAGE,
						limit: DEFAULT_LIMIT,
						lastPage: DEFAULT_PAGE,
					},
				},
			}),
		);

	const updateFilters = action((patch: Partial<Filters>) => {
		page.set(DEFAULT_PAGE);
		filters.set((current) => ({ ...current, ...patch }));
	});

	const setPage = action((nextPage: number) => {
		const lastPage = Math.max(DEFAULT_PAGE, decksResource.data().meta.lastPage);
		page.set(Math.min(Math.max(DEFAULT_PAGE, nextPage), lastPage));
	});

	const setLimit = action((nextLimit: number) => {
		if (!DECK_PAGE_SIZES.some((pageSize) => pageSize === nextLimit)) return;

		page.set(DEFAULT_PAGE);
		limit.set(nextLimit);
	});

	const removeDeckFromPage = (id: string) => {
		const current = decksResource.data();
		const items = current.items.filter((deck) => deck.id !== id);

		if (items.length === current.items.length) return;

		const total = Math.max(0, current.meta.total - 1);
		const lastPage = Math.max(DEFAULT_PAGE, Math.ceil(total / current.meta.limit));

		decksResource.data.set({
			items,
			meta: { ...current.meta, total, lastPage },
		});

		if (page() > lastPage) page.set(lastPage);
	};

	const createDeck = action(async (deckPayload: CreateDeckPayload) => {
		const deck = await deckService.createDeck(deckPayload);

		if (page() !== DEFAULT_PAGE) {
			page.set(DEFAULT_PAGE);
			return;
		}

		decksResource.data.set((current) => {
			const total = current.meta.total + 1;
			return {
				items: [deck, ...current.items].slice(0, current.meta.limit),
				meta: {
					...current.meta,
					total,
					lastPage: Math.max(
						DEFAULT_PAGE,
						Math.ceil(total / current.meta.limit),
					),
				},
			};
		});
	}).extend(withAsync());

	const updateDeck = action(async (deck: UpdateDeckPayload) => {
		const updatedDeck = await deckService.updateDeck(deck);

		decksResource.data.set((current) => ({
			...current,
			items: current.items.map((item) =>
				item.id === deck.id ? updatedDeck : item,
			),
		}));
	}).extend(withAsync());

	const toggleFavorite = action(async (id: string) => {
		const deck = await wrap(
			deckService.toggleFavorite(decksResource.data().items, id),
		);

		if (scope() === "favorites" && !deck.isFavorite()) {
			removeDeckFromPage(id);
		}
	}).extend(withAsync(), withTransaction());

	const toggleDeckVisibility = action(async (id: string) => {
		await wrap(
			deckService.toggleDeckVisibility(decksResource.data().items, id),
		);
	}).extend(withAsync(), withTransaction());

	const deleteDeck = action(async (id: string) => {
		await deckService.deleteDeck(id);
		removeDeckFromPage(id);
	}).extend(withAsync());

	return {
		scope,
		page,
		limit,
		filters,
		updateFilters,
		setPage,
		setLimit,
		decksResource,
		createDeck,
		updateDeck,
		toggleFavorite,
		toggleDeckVisibility,
		deleteDeck,
	};
};

export type DecksStore = ReturnType<typeof createDecksStore>;
