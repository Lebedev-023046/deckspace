import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { DeckCard } from "@/entities/deck/ui/card/deck-card";
import { DeckList } from "@/entities/deck/ui/list/deck-list";
import { DeckListLoading } from "@/entities/deck/ui/list/deck-list.loading";
import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { AsyncWrapper } from "@/shared/ui/components/async-wrapper";
import { ErrorAlert } from "@/shared/ui/components/errors/error-alert";
import { Show } from "@/shared/ui/components/show";
import NiceModal from "@ebay/nice-modal-react";
import { reatomComponent } from "@reatom/react";
import { generatePath } from "react-router-dom";
import { FavoriteButton } from "./components/favorite-button/favorite.button";
import { FilterSection } from "./components/filters/filter.section";
import { DeckPagination } from "./components/pagination/deck-pagination";
import { DecksManagementLayout } from "./decks-management.layout";
import { CreateDeckModal } from "./form-dialogs/create-deck-form-dialog/dialog/create-deck.dialog";
import { UpdateDeckModal } from "./form-dialogs/update-deck-form-dialog/dialog/update-deck.dialog";

export const DecksManagemenFeture = reatomComponent(function DecksManagemenFeture() {
	const {
		scope,
		decksResource,
		createDeck,
		updateDeck,
		toggleFavorite,
		toggleDeckVisibility,
		deleteDeck,
	} = useDecksStore();
	const pageCopy = {
		my: {
			title: "My Decks",
			description: "Create, edit, and organize your decks.",
		},
		explore: {
			title: "Explore Decks",
			description: "Discover public decks and add useful collections to favorites.",
		},
		favorites: {
			title: "Favorite Decks",
			description: "Return to the public decks you saved for later.",
		},
	}[scope()];

	return (
		<DecksManagementLayout
			title={pageCopy.title}
			description={pageCopy.description}
			filtersSlot={
				<FilterSection
					actions={
						<Show when={scope() === "my"} fallback={null}>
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
						</Show>
					}
				/>
			}
		>
			<AsyncWrapper
				data={decksResource.data().items}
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
								onToggleVisibility={
									deck.permissions.canEdit
										? () => toggleDeckVisibility(deck.id)
										: undefined
								}
								favoriteSlot={
									<Show when={deck.permissions.canFavorite} fallback={null}>
										<FavoriteButton
											isFavorite={deck.isFavorite}
											disabled={!toggleFavorite.ready()}
											action={() => toggleFavorite(deck.id)}
										/>
									</Show>
								}
								actions={
									<>
										<Show when={deck.permissions.canEdit} fallback={null}>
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
										</Show>
										<Show when={deck.permissions.canDelete} fallback={null}>
											<Button
												variant="destructive"
												onClick={() => deleteDeck(deck.id)}
											>
												Delete
											</Button>
										</Show>
									</>
								}
							/>
						)}
					/>
				)}
			</AsyncWrapper>
			<DeckPagination />
		</DecksManagementLayout>
	);
});
