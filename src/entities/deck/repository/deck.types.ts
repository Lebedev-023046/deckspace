import { type components, type operations } from "@shared/dto/dtos";

export type DeckDTO = components["schemas"]["DeckSummaryDto"];

export type CreateDeckPayload = components["schemas"]["CreateDeckDto"];
export type UpdateDeckPayload = components["schemas"]["UpdateDeckDto"];

export type DecksQueryParams = operations["getDecks"]["parameters"]["query"];

export type DeckTagsQueryParams =
	operations["getAllDeckTags"]["parameters"]["query"];

export type DeckTagDTO = components["schemas"]["DeckTagDto"];
