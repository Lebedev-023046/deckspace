import {
	httpClient,
	type ApiResponseWithMeta,
	type RequestConfig,
} from "@/shared/api/http-client";
import type { DeckRepository } from "./deck-repository.types";
import type {
	DeckDTO,
	DecksQueryParams,
	DeckTagDTO,
	DeckTagsQueryParams,
} from "./deck.types";

const ENDPOINT = "/decks";

export class DeckApi implements DeckRepository {
	async getAllDeckTags(
		requestConfig?: RequestConfig<DeckTagsQueryParams>,
	): ApiResponseWithMeta<DeckTagDTO[]> {
		return httpClient.get(`${ENDPOINT}-tags`, requestConfig?.config);
	}
	async getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]> {
		return httpClient.get(ENDPOINT, requestConfig?.config);
	}

	async getFavoriteDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]> {
		return httpClient.get(`${ENDPOINT}/favorites/ids`, requestConfig?.config);
	}
}
