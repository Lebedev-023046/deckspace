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
	UpdateDeckPayload,
} from "./deck.types";

const ENDPOINT = "/decks";

export class DeckApi implements DeckRepository {
	async getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]> {
		return httpClient.get(ENDPOINT, requestConfig?.config);
	}

	async getFavoriteDeckIds(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponse<string[]> {
		return httpClient.get(`${ENDPOINT}/favorites/ids`, requestConfig?.config);
	}

	async createDeck({
		params,
		config,
	}: RequestConfig<CreateDeckPayload>): ApiResponse<DeckDTO> {
		return httpClient.post(ENDPOINT, params, config);
	}

	async updateDeck({
		params,
		config,
	}: RequestConfig<UpdateDeckPayload>): ApiResponse<DeckDTO> {
		const { id, ...rest } = params;

		return httpClient.put(`${ENDPOINT}/${id}`, rest, config);
	}

	async patchDeck({
		params,
		config,
	}: RequestConfig<{ id: string }>): ApiResponse<DeckDTO> {
		const { id, ...rest } = params;
		return httpClient.patch(`${ENDPOINT}/${id}`, rest, config);
	}

	async deleteDeck({
		params,
	}: RequestConfig<{ id: string }>): ApiResponse<{ id: string }> {
		return httpClient.delete(`${ENDPOINT}/${params?.id}`);
	}
}
