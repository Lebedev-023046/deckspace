import { type components, type operations } from "@shared/dto/dtos";

export type DeckDTO = components["schemas"]["DeckSummaryDto"];

export type CreateDeckPayload = components["schemas"]["CreateDeckDto"] & {
	coverThemeId?: string;
};
export type UpdateDeckPayload = components["schemas"]["UpdateDeckDto"] & {
	id: string;
};

export type DecksQueryParams = operations["getDecks"]["parameters"]["query"];
