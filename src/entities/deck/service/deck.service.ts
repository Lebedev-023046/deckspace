import type { Deck, DeckTag } from "../model/deck";
import { DeckModel } from "../model/deck.model";
import type { DeckRepository } from "../repository/deck-repository.types";
import { DeckApi } from "../repository/deck.api";
import type { DecksQueryParams } from "../repository/deck.types";

export interface DeckService {
	getDecks(params: DecksQueryParams): Promise<Deck[]>;
}

export class DeckService {
	private readonly deckRepository: DeckRepository;
	constructor(deckRepository: DeckRepository) {
		this.deckRepository = deckRepository;
	}

	async getDecks(params: DecksQueryParams): Promise<Deck[]> {
		const { data } = await this.deckRepository.getDecks({
			config: {
				params: {
					...params,
				},
			},
		});

		return DeckModel.fromDeckDTO(data.items);
	}

	async getAllDeckTags(): Promise<DeckTag[]> {
		const { data } = await this.deckRepository.getAllDeckTags({
			config: {
				params: {
					limit: Infinity,
				},
			},
		});
		return DeckModel.fromDeckTagDTO(data.items);
	}
}

export const deckService = new DeckService(new DeckApi());
