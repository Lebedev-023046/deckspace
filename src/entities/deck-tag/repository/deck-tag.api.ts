import {
	httpClient,
	type ApiResponseWithMeta,
	type RequestConfig,
} from "@/shared/api/http-client";
import type { DeckTagRepository } from "./deck-tag-repository.types";
import type { DeckTagDTO, DeckTagQueryParams } from "./deck-tag.types";

const ENDPOINT = "/decks";

export class DeckTagApi implements DeckTagRepository {
	async getAllDeckTags(
		requestConfig?: RequestConfig<DeckTagQueryParams>,
	): ApiResponseWithMeta<DeckTagDTO[]> {
		return httpClient.get(`${ENDPOINT}-tags`, requestConfig?.config);
	}
}
