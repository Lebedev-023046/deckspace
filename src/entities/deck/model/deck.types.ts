import type { DeckTag } from "@/entities/deck-tag/model/deck-tag.types";
import type { Atom } from "@reatom/core";

export interface Deck {
	id: string;
	title: Atom<string>;
	description: string;
	isPublic: boolean;
	coverImageUrl: string;
	totalCards: number;
	ownerId: string;
	owner: { id: string; name: string };
	deckTags: DeckTag[];
}
