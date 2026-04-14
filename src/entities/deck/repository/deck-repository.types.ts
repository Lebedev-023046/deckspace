import type {
	ApiResponse,
	ApiResponseWithMeta,
	RequestConfig,
} from "@/shared/api/http-client";
import type {
	CreateDeckPayload,
	DeckDTO,
	DecksQueryParams,
	UpdateDeckPayload,
} from "./deck.types";

export interface DeckRepository {
	getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]>;
	getFavoriteDecks(
		requestConfig?: RequestConfig,
	): ApiResponseWithMeta<DeckDTO[]>;
	// getDeckById(requestConfig: RequestConfig<{ id: string }>): Promise<deckDTO>;

	createDeck(
		requestConfig?: RequestConfig<CreateDeckPayload>,
	): ApiResponse<DeckDTO>;

	toggleDeckVisibility(
		requestConfig?: RequestConfig<{ id: string }>,
	): ApiResponse<DeckDTO>;

	updateDeck(
		requestConfig?: RequestConfig<UpdateDeckPayload>,
	): ApiResponse<DeckDTO>;
	deleteDeck(
		requestConfig?: RequestConfig<{ id: string }>,
	): ApiResponse<{ id: string }>;
}
