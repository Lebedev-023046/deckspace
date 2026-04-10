import {
	httpClient,
	type ApiResponse,
	type ApiResponseWithMeta,
	type RequestConfig,
} from "@/shared/api/http-client";
import type { DeckRepository } from "./deck-repository.types";
import type {
	CreateDeckPayload,
	DeckDTO,
	DecksQueryParams,
} from "./deck.types";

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

	async createDeck({
		params,
		config,
	}: RequestConfig<CreateDeckPayload>): ApiResponse<DeckDTO> {
		return httpClient.post(ENDPOINT, params, config);
	}
}
