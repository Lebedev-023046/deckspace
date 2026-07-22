import type { ReactNode } from "react";
import { Button } from "../../base-components/button";
import {
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Dialog as UIDialog,
} from "../../base-components/dialog";
import { Show } from "../show";

type DialogProps = {
	title: string;
	children: ReactNode;
	open: boolean;
	isError?: boolean;
	isLoading?: boolean;
	onOpenChange?: (open: boolean) => void;
	actionText?: string;
	onOk?: () => void;
	onCancel?: () => void;
};

export const Dialog = ({
	title,
	actionText,
	isLoading,
	children,
	open,
	onOpenChange,
	onOk,
	onCancel,
}: DialogProps) => {
	return (
		<UIDialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="w-full max-w-120!">
				<DialogHeader>
					<DialogTitle className="text-secondary">{title}</DialogTitle>
				</DialogHeader>

				{children}

				<Show when={!!onOk} fallback={null}>
					<DialogFooter>
						<Button variant="outline" onClick={onCancel}>
							Cancel
						</Button>

						<Button isLoading={isLoading} onClick={onOk} variant="secondary">
							{actionText ?? "Save"}
						</Button>
					</DialogFooter>
				</Show>
			</DialogContent>
		</UIDialog>
	);
};
