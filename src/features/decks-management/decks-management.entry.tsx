import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { DeckCard } from "@/entities/deck/ui/card/deck-card";
import { DeckList } from "@/entities/deck/ui/list/deck-list";
import { DeckListLoading } from "@/entities/deck/ui/list/deck-list.loading";
import { Button } from "@/shared/ui/base-components/button";
import { AsyncWrapper } from "@/shared/ui/components/async-wrapper";
import { ErrorAlert } from "@/shared/ui/components/errors/error-alert";
import NiceModal from "@ebay/nice-modal-react";
import { reatomComponent } from "@reatom/react";
import { FilterSection } from "./components/filters/filter.section";
import { DecksManagementLayout } from "./decks-management.layout";
import { CreateDeckModal } from "./form-dialogs/create-deck-form-dialog/dialog/create-deck.dialog";
import { UpdateDeckModal } from "./form-dialogs/update-deck-form-dialog/dialog/update-deck.dialog";

export const DecksManagemenFeture = reatomComponent(() => {
	const toggleVisibility = (deckId: string) => {
		console.log({ deckId });
	};

	const { decksResource, createDeck, updateDeck, deleteDeck } = useDecksStore();

	return (
		<DecksManagementLayout
			title="My Decks"
			description="Create, edit, and organize decks with fast inline actions, clear visibility controls, and metadata that reflects deck readiness rather than study progress."
			filtersSlot={
				<FilterSection
					actions={
						<Button
							className="hover:bg-secondary/95"
							variant="secondary"
							size="lg"
							onClick={() =>
								NiceModal.show(CreateDeckModal, {
									createAction: createDeck,
								})
							}
						>
							Create Deck
						</Button>
					}
				/>
			}
		>
			<AsyncWrapper
				data={decksResource.data()}
				isLoading={!decksResource.ready()}
				loadingSlot={<DeckListLoading />}
				isError={!!decksResource.error()}
				errorSlot={
					<ErrorAlert
						errorMessage={
							decksResource.error()?.message ?? "Something went wrong"
						}
					/>
				}
			>
				{(decks) => (
					<DeckList
						decks={decks}
						renderDeck={(deck) => (
							<DeckCard
								deckBGImage={deck.coverImageUrl}
								title={deck.title}
								description={deck.description}
								// isFavorite={false}
								isPublic={deck.isPublic}
								tags={deck.deckTags}
								cardsCount={deck.totalCards}
								// progress={0}
								toggleVisibilitySlot={
									<Button
										variant="ghost"
										onClick={() => toggleVisibility(deck.id)}
									>
										{deck.isPublic ? "Public" : "Private"}
									</Button>
								}
								actions={
									<>
										<Button
											variant="ghost"
											onClick={() =>
												NiceModal.show(UpdateDeckModal, {
													updateAction: updateDeck,
													deck,
												})
											}
										>
											Edit
										</Button>
										<Button
											variant="destructive"
											onClick={() => deleteDeck(deck.id)}
										>
											Delete
										</Button>
									</>
								}
							/>
						)}
					/>
				)}
			</AsyncWrapper>
		</DecksManagementLayout>
	);
});
