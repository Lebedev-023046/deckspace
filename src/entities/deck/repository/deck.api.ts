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
	FavoriteDeckResponse,
	PatchDeckPayload,
	UpdateDeckPayload,
} from "./deck.types";

const ENDPOINT = "/decks";

export class DeckApi implements DeckRepository {
	async getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]> {
		return httpClient.get(ENDPOINT, requestConfig?.config);
	}

	async addFavorite({
		params,
		config,
	}: RequestConfig<{ id: string }>): ApiResponse<FavoriteDeckResponse> {
		return httpClient.put(`${ENDPOINT}/${params.id}/favorite`, undefined, config);
	}

	async removeFavorite({
		params,
		config,
	}: RequestConfig<{ id: string }>): ApiResponse<FavoriteDeckResponse> {
		return httpClient.delete(`${ENDPOINT}/${params.id}/favorite`, config);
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
	}: RequestConfig<PatchDeckPayload>): ApiResponse<DeckDTO> {
		const { id, ...rest } = params;
		return httpClient.patch(`${ENDPOINT}/${id}`, rest, config);
	}

	async deleteDeck({
		params,
		config,
	}: RequestConfig<{ id: string }>): ApiResponse<void> {
		return httpClient.delete(`${ENDPOINT}/${params.id}`, config);
	}
}
