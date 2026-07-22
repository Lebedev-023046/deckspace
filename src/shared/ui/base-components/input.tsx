import { cn } from "@/shared/lib/utils";
import { Show } from "@/shared/ui/components/show";
import * as React from "react";

interface InputProps extends React.ComponentProps<"input"> {
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
}

function Input({ className, type, leftIcon, rightIcon, ...props }: InputProps) {
	return (
		<div className="relative">
			<Show when={!!leftIcon} fallback={null}>
				<div className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
					{leftIcon}
				</div>
			</Show>

			<input
				type={type}
				data-slot="input"
				className={cn(
					"h-8 w-full min-w-0 rounded-lg border border-input bg-transparent text-base transition-colors outline-none",
					"px-2.5 py-4.5",
					leftIcon && "pl-10",
					rightIcon && "pr-10",
					"file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
					"placeholder:text-muted-foreground",
					"focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
					"disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
					"aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
					"md:text-sm dark:bg-input/30 dark:disabled:bg-input/80",
					"dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
					className,
				)}
				{...props}
			/>
			<Show when={!!rightIcon} fallback={null}>
				<div className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
					{rightIcon}
				</div>
			</Show>
		</div>
	);
}

export { Input };
