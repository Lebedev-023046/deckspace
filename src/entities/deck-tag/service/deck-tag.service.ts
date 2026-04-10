import { DeckTagModel } from "../model/deck-tag.model";
import type { DeckTag } from "../model/deck-tag.types";
import type { DeckTagRepository } from "../repository/deck-tag-repository.types";
import { DeckTagApi } from "../repository/deck-tag.api";

export interface DeckTagService {
	getAllDeckTags(): Promise<DeckTag[]>;
}

export class DeckTagService {
	private readonly deckRepository: DeckTagRepository;
	constructor(deckRepository: DeckTagRepository) {
		this.deckRepository = deckRepository;
	}

	async getAllDeckTags(): Promise<DeckTag[]> {
		const { data } = await this.deckRepository.getAllDeckTags({
			config: {
				params: {
					limit: Infinity,
				},
			},
		});
		return DeckTagModel.fromDeckTagDTO(data.items);
	}
}

export const deckTagService = new DeckTagService(new DeckTagApi());
