import { MyDecksPage } from "@/pages/my-decks-page/my-decks.page";
import { ROUTES } from "@/shared/routes";
import type { RouteObject } from "react-router-dom";
import { BaseLayout } from "../base-layout";

export const publicRoutes: RouteObject[] = [
	{
		element: <BaseLayout />,
		children: [{ path: ROUTES.MY_DESKS.path, element: <MyDecksPage /> }],
	},
];
