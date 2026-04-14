import { withErrorHandling } from "@/shared/api/errors/withErrorHandling";
import { wrap } from "@reatom/core";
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
			const { data } = await this.deckRepository.getDecks({
				config: {
					params: {
						...params,
					},
				},
			});

			return DeckModel.fromManyDecksDTO(data.items);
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

	async toggleDeckVisibility(decks: Deck[], id: string): Promise<Deck> {
		DeckModel.toggleDeckVisibility(decks, id);

		return withErrorHandling(async () => {
			const { data } = await wrap(
				this.deckRepository.toggleDeckVisibility({
					params: {
						id,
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
