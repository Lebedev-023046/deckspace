import type { DeckTag } from "@/entities/deck-tag/model/deck-tag.types";
import type { Atom } from "@reatom/core";

export interface Deck {
	id: string;
	title: string;
	description: string;
	isPublic: Atom<boolean>;
	isFavorite: Atom<boolean>;
	coverImageUrl: string;
	totalCards: number;
	ownerId: string;
	owner: { id: string; name: string };
	deckTags: DeckTag[];
	permissions: {
		canEdit: boolean;
		canDelete: boolean;
		canPractice: boolean;
		canFavorite: boolean;
	};
}

export interface DecksPage {
	items: Deck[];
	meta: {
		total: number;
		page: number;
		limit: number;
		lastPage: number;
	};
}
