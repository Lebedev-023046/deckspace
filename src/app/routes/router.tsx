import { SessionStoreProvider } from "@/core/auth/session/session.provider";
import { deckTagService } from "@/entities/deck-tag/service/deck-tag.service";
import { DeckTagStoreProvider } from "@/entities/deck-tag/store/deck-tag.provider";
import NiceModal from "@ebay/nice-modal-react";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { authRoutes } from "./auth.routes";
import { publicRoutes } from "./public.routes";

// I place DeckTagStoreProvider outside the NiceModal Provider to have access to it in all routes even in modals (which renders outside the div.#root)

export const router = createBrowserRouter([
	{
		element: (
			<DeckTagStoreProvider deckTagService={deckTagService}>
				<NiceModal.Provider>
					<SessionStoreProvider>
						<Outlet />
					</SessionStoreProvider>
				</NiceModal.Provider>
			</DeckTagStoreProvider>
		),
		children: [...authRoutes, ...publicRoutes],
	},
]);
