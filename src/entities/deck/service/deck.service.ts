import { DeckModel } from "../model/deck.model";
import type { Deck } from "../model/deck.types";
import type { DeckRepository } from "../repository/deck-repository.types";
import { DeckApi } from "../repository/deck.api";
import type {
	CreateDeckPayload,
	DecksQueryParams,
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
		const { data } = await this.deckRepository.getDecks({
			config: {
				params: {
					...params,
				},
			},
		});

		return DeckModel.fromDeckDTO(data.items);
	}

	async createDeck(deck: CreateDeckPayload): Promise<Deck[]> {
		const { data } = await this.deckRepository.createDeck({
			params: {
				...deck,
			},
		});

		return DeckModel.fromDeckDTO([data]);
	}
}

export const deckService = new DeckService(new DeckApi());
