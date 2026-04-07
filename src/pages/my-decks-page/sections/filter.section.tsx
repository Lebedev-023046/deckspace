import { Input } from "@/shared/ui/base-components/input";
import { Select, type Option } from "@/shared/ui/components/select";
import { Search } from "lucide-react";

interface FilterSectionProps {
	tagOptions: Option[];
	visibilityOptions: Option[];
	sortOptions: Option[];
	actions: React.ReactNode;
}

export function FilterSection({
	tagOptions,
	visibilityOptions,
	sortOptions,
	actions,
}: FilterSectionProps) {
	return (
		<section className="container">
			<div className="flex justify-between items-center w-full">
				<div className="flex gap-4 flex-wrap">
					<Input
						placeholder="Search decks..."
						className="max-w-100"
						leftIcon={<Search />}
					/>

					<Select
						placeholder="Select tags"
						isMulti
						options={
							tagOptions ?? [
								{ value: "Tag 1", label: "Tag 1" },
								{ value: "Tag 2", label: "Tag 2" },
								{ value: "Tag 3", label: "Tag 3" },
							]
						}
						className="min-w-60"
					/>
					<Select
						defaultValue={{ label: "Visibility: All", value: "all" }}
						placeholder="Select visibility"
						options={
							visibilityOptions ?? [
								{ label: "Visibility: All", value: "all" },
								{ label: "Visibility: Public", value: "public" },
								{ label: "Visibility: Private", value: "private" },
							]
						}
						className="min-w-60"
					/>
				</div>
				<div className="flex items-center gap-4 flex-wrap">
					<Select
						defaultValue={{
							label: "Sort by: Last Updated",
							value: "last_updated",
						}}
						placeholder="Select sort order"
						options={
							sortOptions ?? [
								{
									label: "Sort by: Last Updated",
									value: "last_updated",
								},
								{
									label: "Sort by: Newest",
									value: "newest",
								},
								{
									label: "Sort by: Oldest",
									value: "oldest",
								},
							]
						}
						className="min-w-60"
					/>
					{actions}
				</div>
			</div>
		</section>
	);
}
