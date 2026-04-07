import { DeckCard } from "@/entities/deck/ui/deck-card";
import { Button } from "@/shared/ui/base-components/button";
import { Typography } from "@/shared/ui/components/typography";
import { decks } from "./mock/decks";
import { FilterSection } from "./sections/filter.section";

export function MyDecksPage() {
	const toggleVisibility = (deckId: string) => {
		console.log({ deckId });
	};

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
				tagOptions={[]}
				visibilityOptions={[]}
				sortOptions={[]}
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
			<div className="container grid gap-6 md:grid-cols-2 xl:grid-cols-3">
				{decks.map((deck) => (
					<DeckCard
						key={deck.id}
						deckBGImage={deck.deckBGImage}
						title={deck.title}
						isFavorite={deck.isFavorite}
						isPublic={deck.isPublic}
						tags={deck.tags}
						cardsCount={deck.cardsCount}
						progress={deck.progress}
						toggleVisibilitySlot={
							<Button
								variant="ghost"
								size="sm"
								onClick={() => toggleVisibility(deck.id)}
							>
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
				))}
			</div>
		</section>
	);
}
