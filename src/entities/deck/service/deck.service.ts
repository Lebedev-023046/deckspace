import { withErrorHandling } from "@/shared/api/errors/withErrorHandling";
import { wrap } from "@reatom/core";
import { DeckModel } from "../model/deck.model";
import type { Deck, DecksPage } from "../model/deck.types";
import type { DeckRepository } from "../repository/deck-repository.types";
import { DeckApi } from "../repository/deck.api";
import type {
	CreateDeckPayload,
	DecksQueryParams,
	UpdateDeckPayload,
} from "../repository/deck.types";

export class DeckService {
	private readonly deckRepository: DeckRepository;
	constructor(deckRepository: DeckRepository) {
		this.deckRepository = deckRepository;
	}

	async getDecks(params: DecksQueryParams): Promise<DecksPage> {
		return withErrorHandling(async () => {
			const { data } = await this.deckRepository.getDecks({
				config: {
					params,
				},
			});

			return {
				items: DeckModel.fromManyDecksDTO(data.items),
				meta: data.meta,
			};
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

	async toggleFavorite(decks: Deck[], id: string): Promise<Deck> {
		const wasFavorite = decks.find((deck) => deck.id === id)?.isFavorite();
		const target = DeckModel.toggleFavoriteStatus(decks, id);

		return withErrorHandling(async () => {
			const request = wasFavorite
				? this.deckRepository.removeFavorite({ params: { id } })
				: this.deckRepository.addFavorite({ params: { id } });
			const { data } = await wrap(request);

			if (typeof data.isFavorite === "boolean") {
				target.isFavorite.set(data.isFavorite);
			}

			return target;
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

	async deleteDeck(id: string): Promise<void> {
		return withErrorHandling(async () => {
			await this.deckRepository.deleteDeck({
				params: {
					id,
				},
			});
		});
	}
}

export const deckService = new DeckService(new DeckApi());
