import { DeckCardLoading } from "../card/deck-card.loading";
import { List } from "@/shared/ui/components/list";

export function DeckListLoading() {
	return (
		<List
			data={Array.from({ length: 3 }, (_, id) => ({ id }))}
			renderItem={() => <DeckCardLoading />}
			className="container grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8"
		/>
	);
}
