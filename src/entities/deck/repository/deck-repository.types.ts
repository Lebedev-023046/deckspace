import type {
	ApiResponse,
	ApiResponseWithMeta,
	RequestConfig,
} from "@/shared/api/http-client";
import type {
	CreateDeckPayload,
	DeckDTO,
	DecksQueryParams,
	FavoriteDeckResponse,
	PatchDeckPayload,
	UpdateDeckPayload,
} from "./deck.types";

export interface DeckRepository {
	getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]>;
	addFavorite(
		requestConfig: RequestConfig<{ id: string }>,
	): ApiResponse<FavoriteDeckResponse>;
	removeFavorite(
		requestConfig: RequestConfig<{ id: string }>,
	): ApiResponse<FavoriteDeckResponse>;

	createDeck(
		requestConfig: RequestConfig<CreateDeckPayload>,
	): ApiResponse<DeckDTO>;

	patchDeck(
		requestConfig: RequestConfig<PatchDeckPayload>,
	): ApiResponse<DeckDTO>;

	updateDeck(
		requestConfig: RequestConfig<UpdateDeckPayload>,
	): ApiResponse<DeckDTO>;
	deleteDeck(
		requestConfig: RequestConfig<{ id: string }>,
	): ApiResponse<void>;
}
