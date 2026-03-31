interface HeaderLayoutProps {
	logoSlot: React.ReactNode;
	navbarSlot: React.ReactNode;
	actionsSlot: React.ReactNode;
}

export function HeaderLayout({
	logoSlot,
	navbarSlot,
	actionsSlot,
}: HeaderLayoutProps) {
	return (
		<header className="flex justify-between items-center p-4 gap-4">
			{logoSlot}
			{navbarSlot}
			{actionsSlot}
		</header>
	);
}
