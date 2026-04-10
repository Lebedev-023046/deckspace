import { atom } from "@reatom/core";
import type { DeckDTO } from "../repository/deck.types";
import type { Deck } from "./deck.types";

export const visibilityFilterValues = ["all", "public", "private"] as const;
export const sortByFilterValues = ["last_updated", "newest", "oldest"] as const;

export type VisibilityFilter = (typeof visibilityFilterValues)[number];
export type SortByFilter = (typeof sortByFilterValues)[number];

export class DeckModel {
	static fromOneDeckDTO(dto: DeckDTO): Deck {
		return {
			id: dto.id,
			title: atom(dto.title),
			description: atom(dto.description),
			isPublic: atom(dto.isPublic),
			coverImageUrl: atom(dto.coverImageUrl),
			totalCards: dto.totalCards,
			ownerId: dto.ownerId,
			owner: dto.owner,
			deckTags: atom(
				dto.deckTags.map((tagInfo) => ({
					id: tagInfo.tag.id,
					name: tagInfo.tag.name,
				})),
			),
		};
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
