import { type components, type operations } from "@shared/dto/dtos";

export type DeckTagQueryParams =
	operations["getAllDeckTags"]["parameters"]["query"];

export type DeckTagDTO = components["schemas"]["DeckTagDto"];
