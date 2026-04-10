import { createDI } from "@/shared/lib/react/create-di";
import { useState } from "react";
import type { DeckTagService } from "../service/deck-tag.service";
import { createDeckTagStore, type DeckTagStore } from "./deck-tag.store";

export const { Injector, useDI: useDeckTagStore } = createDI<DeckTagStore>();

export function DeckTagStoreProvider({
	children,
	deckTagService,
}: {
	children: React.ReactNode;
	deckTagService: DeckTagService;
}) {
	const [deckTagStore] = useState(() => createDeckTagStore(deckTagService));

	return <Injector value={deckTagStore}>{children}</Injector>;
}
