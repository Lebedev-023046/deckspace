import type { DeckDTO, DeckTagDTO } from "../repository/deck.types";
import type { Deck, DeckTag } from "./deck";

export const visibilityFilterValues = ["all", "public", "private"] as const;
export const sortByFilterValues = ["last_updated", "newest", "oldest"] as const;

export type VisibilityFilter = (typeof visibilityFilterValues)[number];
export type SortByFilter = (typeof sortByFilterValues)[number];

export class DeckModel {
	static fromDeckDTO(dto: DeckDTO[]): Deck[] {
		if (!Array.isArray(dto)) {
			throw new Error("Not valid deckDTO array");
		}
		return dto.map((item) => ({
			id: item.id,
			title: item.title,
			description: item.description,
			isPublic: item.isPublic,
			// isFavorite: item.,
			progress: 0,
			coverImageUrl: item.coverImageUrl,
			totalCards: item.totalCards,
			ownerId: item.ownerId,
			owner: item.owner,
			deckTags: item.deckTags.map((tagInfo) => ({
				id: tagInfo.tag.id,
				name: tagInfo.tag.name,
			})),
		}));
	}

	static fromDeckTagDTO(dto: DeckTagDTO[]): DeckTag[] {
		if (!Array.isArray(dto)) {
			throw new Error("Not valid deckTagDTO array");
		}
		return dto.map((item) => ({
			id: item.id,
			name: item.name,
		}));
	}

	static getTagsOptions(tags: DeckTag[]) {
		return tags.map((tag) => ({
			value: tag.id,
			label: tag.name,
		}));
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
