import {
	httpClient,
	type ApiResponseWithMeta,
	type RequestConfig,
} from "@/shared/api/http-client";
import type { DeckRepository } from "./deck-repository.types";
import type { DeckDTO, DecksQueryParams } from "./deck.types";

const ENDPOINT = "/decks";

export class DeckApi implements DeckRepository {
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
