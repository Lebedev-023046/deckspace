import { deckService } from "@/entities/deck/service/deck.service";
import { DecksStoreProvider } from "@/entities/deck/store/deck.provider";
import { DeckPage } from "@/pages/deck-page/deck.page";
import { DecksPage } from "@/pages/decks-page/decks.page";
import { ROUTES } from "@/shared/routes";
import { redirect, type RouteObject } from "react-router-dom";
import { BaseLayout } from "../base-layout";

export const publicRoutes: RouteObject[] = [
	{
		element: (
			<DecksStoreProvider deckService={deckService}>
				<BaseLayout />
			</DecksStoreProvider>
		),
		children: [
			{
				index: true,
				path: ROUTES.MY_DESKS.path,
				element: <DecksPage />,
				// Redirect to /?scope=my if no scope is provided
				loader: ({ request }) => {
					const url = new URL(request.url);

					if (!url.searchParams.has("scope")) {
						throw redirect(`/?scope=${ROUTES.MY_DESKS.scope}`);
					}

					return null;
				},
			},
			{ path: ROUTES.DECK.path, element: <DeckPage /> },
		],
	},
];
