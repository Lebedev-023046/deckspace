import type {
	ApiResponseWithMeta,
	RequestConfig,
} from "@/shared/api/http-client";
import type { DeckTag } from "../model/deck";
import type { DeckDTO, DecksQueryParams } from "./deck.types";

export interface DeckRepository {
	getDecks(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckDTO[]>;
	getFavoriteDecks(
		requestConfig?: RequestConfig,
	): ApiResponseWithMeta<DeckDTO[]>;
	getAllDeckTags(
		requestConfig?: RequestConfig<DecksQueryParams>,
	): ApiResponseWithMeta<DeckTag[]>;
	// getDeckById(requestConfig: RequestConfig<{ id: string }>): Promise<deckDTO>;
	// createDeck(
	// 	requestConfig?: RequestConfig<createDeckPayload>,
	// ): Promise<deckDTO>;
	// updateDeck(
	// 	requestConfig?: RequestConfig<updateDeckPayload>,
	// ): Promise<deckDTO>;
	// deleteDeck(
	// 	requestConfig?: RequestConfig<{ id: string }>,
	// ): Promise<{ id: string }>;
}
