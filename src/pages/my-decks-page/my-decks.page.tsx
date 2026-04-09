import { useDecksStore } from "@/entities/deck/store/decks.provider";
import { DeckCard } from "@/entities/deck/ui/deck-card";
import { Button } from "@/shared/ui/base-components/button";
import { List } from "@/shared/ui/components/list";
import { Typography } from "@/shared/ui/components/typography";
import { FilterSection } from "./sections/filter.section";

export function MyDecksPage() {
	const toggleVisibility = (deckId: string) => {
		console.log({ deckId });
	};

	const { decksResource } = useDecksStore();

	return (
		<section className="flex flex-col gap-6 mt-10">
			<section className="flex flex-col gap-2">
				<Typography variant="title">My Decks</Typography>
				<Typography variant="description">
					Create, edit, and organize decks with fast inline actions, clear
					visibility controls, and metadata that reflects deck readiness rather
					than study progress.
				</Typography>
			</section>
			<FilterSection
				actions={
					<Button
						className="hover:bg-secondary/95"
						variant="secondary"
						size="lg"
					>
						Create Deck
					</Button>
				}
			/>
			<List
				className="container grid gap-6 md:grid-cols-2 xl:grid-cols-3"
				data={decksResource.data()}
				renderItem={(deck) => (
					<DeckCard
						key={deck.id}
						deckBGImage={deck.coverImageUrl}
						title={deck.title}
						// isFavorite={false}
						isPublic={deck.isPublic}
						tags={deck.deckTags}
						cardsCount={deck.totalCards}
						// progress={0}
						toggleVisibilitySlot={
							<Button variant="ghost" onClick={() => toggleVisibility(deck.id)}>
								{deck.isPublic ? "Public" : "Private"}
							</Button>
						}
						actions={
							<div>
								<Button variant="ghost">Edit</Button>
								<Button variant="destructive">Delete</Button>
							</div>
						}
					/>
				)}
			></List>
		</section>
	);
}
