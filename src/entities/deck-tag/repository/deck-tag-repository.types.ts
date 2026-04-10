import type {
	ApiResponseWithMeta,
	RequestConfig,
} from "@/shared/api/http-client";

import type { DeckTag } from "../model/deck-tag.types";
import type { DeckTagQueryParams } from "./deck-tag.types";

export interface DeckTagRepository {
	getAllDeckTags(
		requestConfig?: RequestConfig<DeckTagQueryParams>,
	): ApiResponseWithMeta<DeckTag[]>;
}
