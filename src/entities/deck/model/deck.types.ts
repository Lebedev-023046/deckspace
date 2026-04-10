import type { DeckTag } from "@/entities/deck-tag/model/deck-tag.types";
import type { Atom } from "@reatom/core";

export interface Deck {
	id: string;
	title: Atom<string>;
	description: Atom<string>;
	isPublic: Atom<boolean>;
	coverImageUrl: Atom<string>;
	totalCards: number;
	ownerId: string;
	owner: { id: string; name: string };
	deckTags: Atom<DeckTag[]>;
}
