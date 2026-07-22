import { atom, withRollback } from "@reatom/core";
import { resolveApiAssetUrl } from "@/shared/api/resolve-api-asset-url";
import type { DeckDTO } from "../repository/deck.types";
import type { Deck } from "./deck.types";

export const visibilityFilterValues = ["all", "public", "private"] as const;
export const sortByFilterValues = ["last_updated", "newest", "oldest"] as const;
export const scopeFilterValues = ["my", "explore", "favorites"] as const;

export type VisibilityFilter = (typeof visibilityFilterValues)[number];
export type SortByFilter = (typeof sortByFilterValues)[number];
export type ScopeFilter = (typeof scopeFilterValues)[number];

export class DeckModel {
	static fromOneDeckDTO(dto: DeckDTO): Deck {
		return {
			id: dto.id,
			title: dto.title,
			description: dto.description,
			isPublic: atom(dto.isPublic).extend(withRollback()),
			isFavorite: atom(dto.isFavorite).extend(withRollback()),
			coverImageUrl: resolveApiAssetUrl(dto.coverImageUrl),
			totalCards: dto.totalCards,
			ownerId: dto.ownerId,
			owner: dto.owner,
			deckTags: dto.tags.map((tag) => ({
					id: tag.id,
					name: tag.name,
				})),
			permissions: dto.permissions,
		};
	}

	static toggleDeckVisibility(decks: Deck[], id: string): Deck {
		const target = decks.find((deck) => deck.id === id);

		if (!target) {
			throw new Error(`Deck with id ${id} not found`);
		}

		target.isPublic.set((prev) => !prev);
		return target;
	}

	static toggleFavoriteStatus(decks: Deck[], id: string): Deck {
		const target = decks.find((deck) => deck.id === id);

		if (!target) {
			throw new Error(`Deck with id ${id} not found`);
		}

		target.isFavorite.set((prev) => !prev);
		return target;
	}

	static fromManyDecksDTO(dto: DeckDTO[]): Deck[] {
		return dto.map((item) => this.fromOneDeckDTO(item));
	}

	static getVisibilityOptions() {
		return visibilityFilterValues.map((value) => ({
			value,
			label: value
				.split("_")
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(" "),
		}));
	}

	static getOrderOptions() {
		return sortByFilterValues.map((value) => ({
			value,
			label: value
				.split("_")
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(" "),
		}));
	}
}
