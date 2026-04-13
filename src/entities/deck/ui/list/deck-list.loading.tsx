import { DeckCardLoading } from "../card/deck-card.loading";
import { DeckList } from "./deck-list";

export function DeckListLoading() {
	return (
		<DeckList
			decks={
				Array.from({ length: 3 }).map((_, index) => ({
					id: index,
				})) as any
			}
			renderDeck={() => <DeckCardLoading />}
		/>
	);
}
