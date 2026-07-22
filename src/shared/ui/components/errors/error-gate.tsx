import { type ReactNode } from "react";
import { Show } from "../show";

type ErrorGateProps = {
	isError: boolean;
	errorSlot?: ReactNode;
	children: ReactNode;
};

export function ErrorGate({ isError, errorSlot, children }: ErrorGateProps) {
	return (
		<Show
			when={!isError}
			fallback={
				<Show
					when={!!errorSlot}
					fallback={<div className="text-sm text-red-600">Произошла ошибка</div>}
				>
					{errorSlot}
				</Show>
			}
		>
			{children}
		</Show>
	);
}
