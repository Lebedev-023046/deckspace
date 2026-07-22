import { cn } from "@/shared/lib/utils";
import type { ComponentProps } from "react";
import { Show } from "./show";

type ListProps<Data extends { id: number | string }> = ComponentProps<"ul"> & {
	data: Data[];
	renderItem: (item: Data) => React.ReactNode;
	emptyDataSlot?: React.ReactNode;
	className?: string;
};

export function List<Data extends { id: number | string }>({
	data,
	renderItem,
	emptyDataSlot,
	className,
	...props
}: ListProps<Data>) {
	return (
		<Show
			when={data.length > 0}
			fallback={emptyDataSlot ?? <div>You have no data</div>}
		>
			<ul className={cn("list-none", className)} {...props}>
				{data.map((item) => (
					<li key={item.id}>{renderItem(item)}</li>
				))}
			</ul>
		</Show>
	);
}
