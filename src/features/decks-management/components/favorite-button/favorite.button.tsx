import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/base-components/button";
import type { Atom } from "@reatom/core";
import { reatomComponent } from "@reatom/react";
import { Star } from "lucide-react";

export const FavoriteButton = reatomComponent(
	({
		action,
		isFavorite,
	}: {
		action?: () => void;
		isFavorite: Atom<boolean>;
	}) => {
		return (
			<Button
				onClick={action}
				variant="ghost"
				className="h-10 w-10 rounded-xl bg-muted/30"
			>
				<Star
					className={cn(
						"size-5",
						isFavorite() ? "text-yellow-500 fill-yellow-500" : "text-gray-200 ",
					)}
				/>
			</Button>
		);
	},
);
