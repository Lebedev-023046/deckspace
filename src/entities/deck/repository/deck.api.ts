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

	async updateDeck({
		params,
		config,
	}: RequestConfig<UpdateDeckPayload>): ApiResponse<DeckDTO> {
		const { id, ...rest } = params;

		return httpClient.put(`${ENDPOINT}/${id}`, rest, config);
	}

	async toggleDeckVisibility({
		params,
		config,
	}: RequestConfig<{ id: string }>): ApiResponse<DeckDTO> {
		return httpClient.patch(
			`${ENDPOINT}/${params?.id}/visibility`,
			params,
			config,
		);
	}

	async deleteDeck({
		params,
	}: RequestConfig<{ id: string }>): ApiResponse<{ id: string }> {
		return httpClient.delete(`${ENDPOINT}/${params?.id}`);
	}
}
