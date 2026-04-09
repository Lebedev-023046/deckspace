import { SearchInput } from "./components/SearchInput";
import { SortBySelect } from "./components/SortBySelect";
import { TagsSelect } from "./components/TagsSelect";
import { VisibilitySelect } from "./components/VisibilitySelect";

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
				<div className="flex items-center gap-4 flex-wrap">
					<SortBySelect />
					{actions}
				</div>
			</div>
		</section>
	);
}
