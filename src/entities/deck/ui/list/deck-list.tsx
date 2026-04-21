import { cn } from "@/shared/lib/utils";
import { List } from "@/shared/ui/components/list";
import { type ComponentProps, type ReactNode } from "react";
import type { Deck } from "../../model/deck.types";

type DeckListProps = {
	decks: Deck[];
	renderDeck: (deck: Deck) => ReactNode;
	emptyDataSlot?: React.ReactNode;
} & ComponentProps<"ul">;

export const DeckList = ({
	decks,
	renderDeck,
	emptyDataSlot,
	className,
	...props
}: DeckListProps) => {
	return (
		<List
			data={decks}
			renderItem={renderDeck}
			emptyDataSlot={emptyDataSlot}
			className={cn(
				"container grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8",
				className,
			)}
			{...props}
		/>
	);
};
