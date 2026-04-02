import type { ReactNode } from "react";

export const AuthFormLayout = ({
	children,
	title,
}: {
	children: ReactNode;
	title: string;
}) => {
	return (
		<div className="flex flex-col justify-center min-h-screen max-w-xl mx-auto">
			<h2 className="text-center text-2xl font-bold mb-4">{title}</h2>
			{children}
		</div>
	);
};
