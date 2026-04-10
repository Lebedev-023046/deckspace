import { cn } from "@/shared/lib/utils";
import type { ComponentProps } from "react";

type ListProps<Data extends { id: number | string }> = ComponentProps<"ul"> & {
	data: Data[];
	renderItem: (item: Data) => React.ReactNode;
	className?: string;
};

export function List<Data extends { id: number | string }>({
	data,
	renderItem,
	className,
	...props
}: ListProps<Data>) {
	console.log(data);
	return (
		<ul className={cn("list-none", className)} {...props}>
			{data.map((item) => (
				<li key={item.id}>{renderItem(item)}</li>
			))}
		</ul>
	);
}
