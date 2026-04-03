import { Button } from "@/shared/ui/button";
import { Select } from "@/shared/ui/components/multi-select/multi-select";
import { Typography } from "@/shared/ui/components/typography";
import { Input } from "@/shared/ui/input";
import { Search } from "lucide-react";

export function MyDecksPage() {
	return (
		<section className="flex flex-col gap-6 mt-12">
			<div className="container flex flex-col gap-2">
				<Typography variant="title">My Decks</Typography>
				<Typography variant="description">
					Create, edit, and organize decks with fast inline actions, clear
					visibility controls, and metadata that reflects deck readiness rather
					than study progress.
				</Typography>
			</div>
			<div className="container">
				<div className="w-full justify-between flex">
					<div className="flex gap-4 flex-wrap">
						<Input
							placeholder="Search decks..."
							className="max-w-100"
							leftIcon={<Search />}
						/>

						<Select
							placeholder="Select tags"
							isMulti
							options={[
								{ value: "Tag 1", label: "Tag 1" },
								{ value: "Tag 2", label: "Tag 2" },
								{ value: "Tag 3", label: "Tag 3" },
							]}
							className="min-w-60"
						/>
						<Select
							defaultValue={{ label: "Visibility: All", value: "all" }}
							placeholder="Select visibility"
							options={[
								{ label: "Visibility: All", value: "all" },
								{ label: "Visibility: Public", value: "public" },
								{ label: "Visibility: Private", value: "private" },
							]}
							className="min-w-60"
						/>
					</div>
					<div className="flex gap-4 flex-wrap">
						<Select
							defaultValue={{
								label: "Sort by: Last Updated",
								value: "last_updated",
							}}
							placeholder="Select sort order"
							options={[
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
							]}
							className="min-w-60"
						/>
						<Button
							className="hover:bg-secondary/95"
							variant="secondary"
							size="lg"
						>
							Create Deck
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
