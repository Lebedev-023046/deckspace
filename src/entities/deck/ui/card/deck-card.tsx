import type { DeckTag } from "@/entities/deck-tag/model/deck-tag.types";
import { Badge } from "@/shared/ui/base-components/badge";
import { Typography } from "@/shared/ui/components/typography";

interface DeckCardProps {
	deckBGImage?: string;
	title: string;
	description?: string;
	// isFavorite?: boolean;
	isPublic?: boolean;
	tags: DeckTag[];
	cardsCount: number;
	// progress: number;
	toggleVisibilitySlot?: React.ReactNode;
	actions?: React.ReactNode;
}

export function DeckCard({
	deckBGImage,
	title = "Frontend Interview Questions",
	description = "",
	// isFavorite = false,
	isPublic = false,
	tags,
	cardsCount = 128,
	// progress = 76,
	toggleVisibilitySlot = null,
	actions = null,
}: DeckCardProps) {
	const visibilitySlot = getVisibilitySlot(isPublic);

	return (
		<div className="flex flex-col h-full gap-2 rounded-2xl overflow-hidden p-4 border bg-accent">
			<div className="w-full flex-[0_1_auto] overflow-hidden rounded-xl">
				<img
					src={deckBGImage}
					alt="deck-bg-image"
					className="w-full h-full object-cover max-h-55"
				/>
			</div>

			<div className="flex flex-col flex-1 gap-2 mt-2">
				<Typography as="h2" className="text-2xl">
					{title}
				</Typography>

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
					{visibilitySlot}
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
				<div className="flex justify-between gap-4 mt-auto">
					<Typography variant="description">
						Visibility Toggle: {toggleVisibilitySlot}
					</Typography>
					<div>{actions}</div>
				</div>
			</div>
		</div>
	);
}

const getVisibilitySlot = (isPublic: boolean) => {
	return (
		<Typography variant="description">
			{isPublic ? "Public Deck" : "Private Deck"}
		</Typography>
	);
};
