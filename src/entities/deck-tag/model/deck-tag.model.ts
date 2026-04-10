import type { DeckTagDTO } from "../repository/deck-tag.types";
import type { DeckTag } from "./deck-tag.types";

export class DeckTagModel {
	static fromDeckTagDTO(dto: DeckTagDTO[]): DeckTag[] {
		if (!Array.isArray(dto)) {
			return [];
		}
		return dto.map((tag) => ({
			id: tag.id,
			name: tag.name,
		}));
	}

	static getTagsOptions(tags: DeckTag[]) {
		return tags.map((tag) => ({
			value: tag.id,
			label: tag.name,
		}));
	}
}
