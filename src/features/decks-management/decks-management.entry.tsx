import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { DeckCard } from "@/entities/deck/ui/card/deck-card";
import { DeckList } from "@/entities/deck/ui/list/deck-list";
import { DeckListLoading } from "@/entities/deck/ui/list/deck-list.loading";
import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { AsyncWrapper } from "@/shared/ui/components/async-wrapper";
import { ErrorAlert } from "@/shared/ui/components/errors/error-alert";
import NiceModal from "@ebay/nice-modal-react";
import { reatomComponent } from "@reatom/react";
import { generatePath } from "react-router-dom";
import { FavoriteButton } from "./components/favorite-button/favorite.button";
import { FilterSection } from "./components/filters/filter.section";
import { DecksManagementLayout } from "./decks-management.layout";
import { CreateDeckModal } from "./form-dialogs/create-deck-form-dialog/dialog/create-deck.dialog";
import { UpdateDeckModal } from "./form-dialogs/update-deck-form-dialog/dialog/update-deck.dialog";

export const DecksManagemenFeture = reatomComponent(() => {
	const {
		decksResource,
		createDeck,
		updateDeck,
		toggleFavorite,
		toggleDeckVisibility,
		deleteDeck,
	} = useDecksStore();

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
								to={generatePath(ROUTES.DECK.path, { id: deck.id })}
								deckBGImage={deck.coverImageUrl}
								title={deck.title}
								description={deck.description}
								isPublic={deck.isPublic}
								tags={deck.deckTags}
								cardsCount={deck.totalCards}
								// progress={0}
								onToggleVisibility={() => toggleDeckVisibility(deck.id)}
								favoriteSlot={
									<FavoriteButton
										isFavorite={deck.isFavorite}
										action={() => toggleFavorite(deck.id)}
									/>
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
