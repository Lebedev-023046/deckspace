export function Show<Data>({
	when,
	data,
	fallback = null,
	children,
}: {
	when: boolean;
	data?: Data;
	fallback?: React.ReactNode;
	children: React.ReactNode | ((data: Data, when: boolean) => React.ReactNode);
}) {
	if (!when) return fallback;
	return typeof children === "function"
		? children(data as Data, when)
		: children;
}
