import { SearchInput } from "./SearchInput";
import { SortBySelect } from "./SortBySelect";
import { TagsSelect } from "./TagsSelect";
import { VisibilitySelect } from "./VisibilitySelect";

interface FilterSectionProps {
	actions: React.ReactNode;
}

export function FilterSection({ actions }: FilterSectionProps) {
	return (
		<section className="container">
			<div className="flex justify-between items-baseline w-full">
				<div className="flex gap-4 flex-wrap">
					<SearchInput />
					<TagsSelect />
					<VisibilitySelect />
				</div>
				<div className="flex items-center justify-end gap-4 flex-wrap">
					<SortBySelect />
					{actions}
				</div>
			</div>
		</section>
	);
}
