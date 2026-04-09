export interface Deck {
	id: string;
	title: string;
	description: string;
	isPublic: boolean;
	coverImageUrl: string;
	totalCards: number;
	ownerId: string;
	owner: { id: string; name: string };
	deckTags: DeckTag[];
}

export interface DeckTag {
	id: string;
	name: string;
}
