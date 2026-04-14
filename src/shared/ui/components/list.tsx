import { cn } from "@/shared/lib/utils";
import type { ComponentProps } from "react";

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
	if (data.length === 0) return emptyDataSlot ?? <div>You have no data</div>;

	return (
		<ul className={cn("list-none", className)} {...props}>
			{data.map((item) => (
				<li key={item.id}>{renderItem(item)}</li>
			))}
		</ul>
	);
}
