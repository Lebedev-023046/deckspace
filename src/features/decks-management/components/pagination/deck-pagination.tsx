import { useDecksStore } from "@/entities/deck/store/deck.provider";
import { DECK_PAGE_SIZES } from "@/entities/deck/store/deck.store";
import { Button } from "@/shared/ui/base-components/button";
import { Select } from "@/shared/ui/components/select";
import { Show } from "@/shared/ui/components/show";
import { Typography } from "@/shared/ui/components/typography";
import { reatomComponent } from "@reatom/react";
import { useEffect } from "react";

const pageSizeOptions = DECK_PAGE_SIZES.map((value) => ({
	value,
	label: `${value} per page`,
}));

export const DeckPagination = reatomComponent(function DeckPagination() {
	const { page, limit, setPage, setLimit, decksResource } = useDecksStore();
	const { total, lastPage } = decksResource.data().meta;
	const currentPage = page();
	const currentLimit = limit();
	const isReady = decksResource.ready();

	useEffect(() => {
		if (lastPage > 0 && currentPage > lastPage) setPage(lastPage);
	}, [currentPage, lastPage, setPage]);

	return (
		<Show when={total > 0} fallback={null}>
			<nav
				aria-label="Deck pagination"
				className="container flex flex-wrap items-center justify-between gap-4 pb-8"
			>
				<Typography variant="description">
					{total} {total === 1 ? "deck" : "decks"}
				</Typography>

				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						disabled={!isReady || currentPage <= 1}
						onClick={() => setPage(currentPage - 1)}
					>
						Previous
					</Button>
					<Typography variant="description">
						Page {currentPage} of {lastPage}
					</Typography>
					<Button
						variant="outline"
						disabled={!isReady || currentPage >= lastPage}
						onClick={() => setPage(currentPage + 1)}
					>
						Next
					</Button>
				</div>

				<Select
					aria-label="Decks per page"
					className="w-40"
					isSearchable={false}
					options={pageSizeOptions}
					value={pageSizeOptions.find((option) => option.value === currentLimit)}
					onChange={(selected) => setLimit(selected?.value ?? currentLimit)}
				/>
			</nav>
		</Show>
	);
});
