import { reatomComponent } from "@reatom/react";
import { Search } from "lucide-react";
import { cn } from "../../../lib/utils";
import { Button } from "../../base-components/button";
import { Input } from "../../base-components/input";
import { useSearchBar } from "./useSearchBar";

interface SearchBarProps {
	expandable?: boolean;
}

export const SearchBar = reatomComponent(
	function SearchBar({ expandable = false }: SearchBarProps) {
		const { isOpen, inputRef, handleOpenChange } = useSearchBar({ expandable });

		return (
			<div className={cn("flex flex-row-reverse items-center gap-2")}>
				<Button
					className="cursor-pointer"
					size="icon-lg"
					onClick={handleOpenChange}
				>
					<Search className="h-4 w-4" />
				</Button>
				<Input
					ref={inputRef}
					placeholder="Search..."
					className={cn(
						"h-9 focus-visible:ring-0 transition-all duration-400",
						isOpen() ? "opacity-100" : "opacity-0 w-0 p-0",
						isOpen() ? "w-64" : "w-0",
					)}
				/>
			</div>
		);
	},
);
