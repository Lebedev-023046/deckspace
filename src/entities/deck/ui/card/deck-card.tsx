import type { DeckTag } from "@/entities/deck-tag/model/deck-tag.types";
import { Badge } from "@/shared/ui/base-components/badge";
import { Button } from "@/shared/ui/base-components/button";
import { Typography } from "@/shared/ui/components/typography";
import { Show } from "@/shared/ui/components/show";
import type { Atom } from "@reatom/core";
import { reatomComponent } from "@reatom/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface DeckCardProps {
	deckBGImage?: string;
	title: string;
	description?: string;
	isPublic: Atom<boolean>;
	tags: DeckTag[];
	cardsCount: number;
	// progress: number;
	onToggleVisibility?: () => void;
	favoriteSlot?: React.ReactNode;
	actions?: React.ReactNode;
	to: string;
}

export const DeckCard = reatomComponent(
	function DeckCard({
		to,
		deckBGImage,
		title = "Frontend Interview Questions",
		description = "",
		isPublic,
		tags,
		cardsCount,
		onToggleVisibility,
		favoriteSlot,
		actions = null,
	}: DeckCardProps) {
		return (
			<div className="flex flex-col h-full gap-2 rounded-2xl overflow-hidden p-4 border bg-accent">
				<div className=" relative w-full flex-[0_1_auto] overflow-hidden rounded-xl">
					<img
						src={deckBGImage}
						alt="deck-bg-image"
						className="w-full h-full min-h-40 object-cover max-h-55"
					/>
					<div className="absolute top-4 right-4">{favoriteSlot}</div>
				</div>

				<div className="flex flex-col flex-1 gap-2 mt-2">
					<div className="flex justify-between items-center gap-2">
						<Typography as="h2" className="text-2xl">
							{title}
						</Typography>
						<Link
							to={to}
							className="flex items-center gap-1 text-gray-400 hover:text-gray-200 transition duration-150"
						>
							Go to deck <ArrowRight size="16" />
						</Link>
					</div>

					<Typography variant="description">{description}</Typography>
					<div className="flex gap-2 flex-wrap">
						{tags.map((tag) => (
							<Badge variant="outline" key={tag.id}>
								{tag.name}
							</Badge>
						))}
					</div>
					<div className="flex justify-between items-center gap-2">
						<Typography variant="description">{cardsCount} cards</Typography>
						<Typography variant="description">
							{isPublic() ? "Public Deck" : "Private Deck"}
						</Typography>
					</div>
					{/*<div className="flex flex-col gap-2">
					<div className="flex justify-between gap-4">
						<Typography variant="description">Deck readiness</Typography>
						<Typography variant="description">{progress}% ready</Typography>
					</div>

					<Progress
						value={progress}
						className="h-2"
						barClassName="bg-secondary"
					/>
				</div>*/}
						<div className="flex justify-between items-center gap-4 mt-auto">
							<Show
								when={!!onToggleVisibility}
								fallback={
									<Typography variant="description">
										{isPublic() ? "Public Deck" : "Private Deck"}
									</Typography>
								}
							>
								<Button variant="ghost" onClick={onToggleVisibility}>
									Visibility: {isPublic() ? "Public" : "Private"}
								</Button>
							</Show>
							<div>{actions}</div>
					</div>
				</div>
			</div>
		);
	},
);

// const getVisibilitySlot = (isPublic: boolean) => {
// 	return (
// 		<Typography variant="description">
// 			{isPublic ? "Public Deck" : "Private Deck"}
// 		</Typography>
// 	);
// };
