import { withErrorHandling } from "@/shared/api/errors/withErrorHandling";
import { atom, withRollback, wrap } from "@reatom/core";
import { DeckModel } from "../model/deck.model";
import type { Deck } from "../model/deck.types";
import type { DeckRepository } from "../repository/deck-repository.types";
import { DeckApi } from "../repository/deck.api";
import type {
	CreateDeckPayload,
	DecksQueryParams,
	UpdateDeckPayload,
} from "../repository/deck.types";

export interface DeckService {
	getDecks(params: DecksQueryParams): Promise<Deck[]>;
}

export class DeckService {
	private readonly deckRepository: DeckRepository;
	constructor(deckRepository: DeckRepository) {
		this.deckRepository = deckRepository;
	}

	async getDecks(params: DecksQueryParams): Promise<Deck[]> {
		return withErrorHandling(async () => {
			const [{ data: decksData }, { data: favoriteDeckIds }] =
				await Promise.all([
					this.deckRepository.getDecks({
						config: {
							params: {
								...params,
							},
						},
					}),
					this.deckRepository.getFavoriteDeckIds(),
				]);

			return DeckModel.fromManyDecksDTO(decksData.items).map((deck) => {
				return {
					...deck,
					isFavorite: atom(favoriteDeckIds.includes(deck.id)).extend(
						withRollback(),
					),
				};
			});
		});
	}

	async getFavoriteDeckIds(): Promise<string[]> {
		return withErrorHandling(async () => {
			const { data } = await this.deckRepository.getFavoriteDeckIds();
			return data;
		});
	}

	async createDeck(deck: CreateDeckPayload): Promise<Deck> {
		return withErrorHandling(async () => {
			const { data } = await this.deckRepository.createDeck({
				params: {
					...deck,
				},
			});

			return DeckModel.fromOneDeckDTO(data);
		});
	}

	async updateDeck(deck: UpdateDeckPayload): Promise<Deck> {
		return withErrorHandling(async () => {
			const { data } = await this.deckRepository.updateDeck({
				params: {
					...deck,
				},
			});

			return DeckModel.fromOneDeckDTO(data);
		});
	}

	async toggleFavorite(decks: Deck[], id: string): Promise<void> {
		const target = DeckModel.toggleFavoriteStatus(decks, id);

		return withErrorHandling(async () => {
			await wrap(
				this.deckRepository.patchDeck({
					params: {
						id,
						isFavorite: target.isFavorite(),
					},
				}),
			);
		});
	}

	async toggleDeckVisibility(decks: Deck[], id: string): Promise<Deck> {
		const target = DeckModel.toggleDeckVisibility(decks, id);

		return withErrorHandling(async () => {
			const { data } = await wrap(
				this.deckRepository.patchDeck({
					params: {
						id,
						isPublic: target.isPublic(),
					},
				}),
			);

			return DeckModel.fromOneDeckDTO(data);
		});
	}

	async deleteDeck(id: string): Promise<{ id: string }> {
		return withErrorHandling(async () => {
			const { data } = await this.deckRepository.deleteDeck({
				params: {
					id,
				},
			});

			return data;
		});
	}
}

export const deckService = new DeckService(new DeckApi());
