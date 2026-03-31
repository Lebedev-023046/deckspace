import { Search } from "lucide-react";
import { useLayoutEffect } from "radix-ui/internal";
import { useRef, useState } from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Input } from "./input";

export function SearchBar() {
	const [open, setOpen] = useState(false);

	const inputRef = useRef<HTMLInputElement>(null);

	useLayoutEffect(() => {
		if (open) {
			inputRef.current?.focus();
		}
	}, [open]);

	return (
		<div className={cn("flex flex-row-reverse items-center gap-2")}>
			<Button
				className="cursor-pointer"
				size="icon-lg"
				onClick={() => setOpen((prev) => !prev)}
			>
				<Search className="h-4 w-4" />
			</Button>
			<Input
				ref={inputRef}
				placeholder="Search..."
				className={cn(
					"h-9 focus-visible:ring-0 transition-all duration-400",
					open ? "opacity-100" : "opacity-0 w-0 p-0",
					open ? "w-64" : "w-0",
				)}
			/>
		</div>
	);
}
