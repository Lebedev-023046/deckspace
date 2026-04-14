import { deckService } from "@/entities/deck/service/deck.service";
import { DecksStoreProvider } from "@/entities/deck/store/deck.provider";
import { DecksPage } from "@/pages/decks-page/decks.page";
import { ROUTES } from "@/shared/routes";
import type { RouteObject } from "react-router-dom";
import { BaseLayout } from "../base-layout";

export const publicRoutes: RouteObject[] = [
	{
		element: (
			<DecksStoreProvider deckService={deckService}>
				<BaseLayout />
			</DecksStoreProvider>
		),
		children: [{ path: ROUTES.MY_DESKS.path, element: <DecksPage /> }],
	},
];
