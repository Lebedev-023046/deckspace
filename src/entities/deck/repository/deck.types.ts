import { type components, type operations } from "@shared/dto/dtos";

export type DeckDTO = components["schemas"]["DeckSummaryDto"];

export type CreateDeckPayload = components["schemas"]["CreateDeckDto"] & {
	coverThemeId?: string;
};
export type UpdateDeckPayload = components["schemas"]["UpdateDeckDto"] & {
	id: string;
};
export type PatchDeckPayload = components["schemas"]["PatchDeckDto"] & {
	id: string;
};

export type FavoriteDeckResponse =
	operations["addFavoriteDeck"]["responses"][200]["content"]["application/json"];

export type DecksQueryParams = operations["getDecks"]["parameters"]["query"];
