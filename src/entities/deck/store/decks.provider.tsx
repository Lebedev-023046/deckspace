import { createDI } from "@/shared/lib/react/create-di";
import { useState } from "react";
import type { DeckService } from "../service/deck.service";
import { createDecksStore, type DecksStore } from "./decks.store";

export const { Injector, useDI: useDecksStore } = createDI<DecksStore>();

export function DecksStoreProvider({
	children,
	deckService,
}: {
	children: React.ReactNode;
	deckService: DeckService;
}) {
	const [decksStore] = useState(() => createDecksStore(deckService));

	return <Injector value={decksStore}>{children}</Injector>;
}
