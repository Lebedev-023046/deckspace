import type {
	ApiResponse,
	ApiResponseWithMeta,
	RequestConfig,
} from "@/shared/api/http-client";
import type {
	CreateDeckPayload,
	DeckDTO,
	DecksQueryParams,
	PatchDeckPayload,
	UpdateDeckPayload,
} from "./deck.types";

export interface DeckRepository {
	getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]>;
	getFavoriteDeckIds(requestConfig?: RequestConfig): ApiResponse<string[]>;
	// getDeckById(requestConfig: RequestConfig<{ id: string }>): Promise<deckDTO>;

	createDeck(
		requestConfig?: RequestConfig<CreateDeckPayload>,
	): ApiResponse<DeckDTO>;

	patchDeck(
		requestConfig?: RequestConfig<Partial<PatchDeckPayload>>,
	): ApiResponse<DeckDTO>;

	updateDeck(
		requestConfig?: RequestConfig<UpdateDeckPayload>,
	): ApiResponse<DeckDTO>;
	deleteDeck(
		requestConfig?: RequestConfig<{ id: string }>,
	): ApiResponse<{ id: string }>;
}
