import { Typography } from "@/shared/ui/components/typography";

interface DecksManagementLayoutProps {
	title: string;
	description: string;
	filtersSlot?: React.ReactNode;
	children: React.ReactNode;
}

export function DecksManagementLayout({
	title,
	description,
	filtersSlot,
	children,
}: DecksManagementLayoutProps) {
	return (
		<section className="flex flex-col gap-6 mt-10">
			<section className="flex flex-col gap-2">
				<Typography variant="title">{title}</Typography>
				<Typography variant="description">{description}</Typography>
			</section>
			{filtersSlot}
			{children}
		</section>
	);
}
