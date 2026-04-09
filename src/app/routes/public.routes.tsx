import { deckService } from "@/entities/deck/service/deck.service";
import { DecksStoreProvider } from "@/entities/deck/store/decks.provider";
import { ExploreDecksPage } from "@/pages/explore-decks-page/explore-decks.page";
import { FavoriteDecksPage } from "@/pages/favorite-decks-page/favorite-decks.page";
import { MyDecksPage } from "@/pages/my-decks-page/my-decks.page";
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
		children: [
			{ path: ROUTES.MY_DESKS.path, element: <MyDecksPage /> },
			{ path: ROUTES.EXPLORE_DECKS.path, element: <ExploreDecksPage /> },
			{ path: ROUTES.FAVORITE_DECKS.path, element: <FavoriteDecksPage /> },
		],
	},
];
